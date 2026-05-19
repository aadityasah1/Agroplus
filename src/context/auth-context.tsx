"use client";

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";
import {
  createUserWithEmailAndPassword,
  deleteUser,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile
} from "firebase/auth";
import { FirebaseError } from "firebase/app";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";

import { auth, db } from "@/lib/firebase/client";
import { buildAddressId } from "@/lib/firebase/helpers";
import { Address, AuthSession, AuthUser, BuyerAccount, FarmerAccount, UserRole } from "@/lib/types";

type LoginResult =
  | { success: true; role: UserRole }
  | { success: false; message: string };

type BuyerRegistrationInput = {
  email: string;
  password: string;
  name: string;
  phone: string;
};

type FarmerRegistrationInput = {
  email: string;
  password: string;
  name: string;
  phone: string;
  address: string;
  farmLocation: string;
  farmName: string;
};

type BuyerProfileInput = {
  name: string;
  phone: string;
};

type AuthContextValue = {
  session: AuthSession | null;
  isHydrated: boolean;
  isAuthBusy: boolean;
  currentUser: AuthUser | null;
  currentBuyer: BuyerAccount | null;
  currentFarmer: FarmerAccount | null;
  login: (email: string, password: string, role: UserRole) => Promise<LoginResult>;
  logout: () => Promise<void>;
  registerBuyer: (input: BuyerRegistrationInput) => Promise<LoginResult>;
  registerFarmer: (input: FarmerRegistrationInput) => Promise<LoginResult>;
  updateBuyerProfile: (input: BuyerProfileInput) => Promise<void>;
  addBuyerAddress: (input: Omit<Address, "id">) => Promise<void>;
  updateFarmerProfile: (
    input: Omit<FarmerRegistrationInput, "email" | "password">
  ) => Promise<void>;
};

const DEFAULT_MEMBERSHIP = "AgroPlus Green";

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const getUserRef = (userId: string) => doc(db, "users", userId);

const normalizeUser = (user: AuthUser): AuthUser =>
  user.role === "buyer"
    ? {
        ...user,
        addresses: user.addresses ?? []
      }
    : user;

const toSession = (user: AuthUser): AuthSession => ({
  email: user.email,
  role: user.role,
  userId: user.id
});

const defaultBuyerAddresses: Address[] = [
  {
    id: "home-no-18-4th-cross-hsr-layout-560102",
    label: "Home",
    line1: "No. 18, 4th Cross, HSR Layout",
    city: "Bengaluru",
    state: "Karnataka",
    pinCode: "560102"
  }
];

const getFirebaseMessage = (error: unknown) => {
  if (error instanceof FirebaseError) {
    switch (error.code) {
      case "auth/email-already-in-use":
        return "This email is already registered. Try logging in instead.";
      case "auth/invalid-email":
        return "Enter a valid email address.";
      case "auth/weak-password":
        return "Password should be at least 6 characters long.";
      case "auth/invalid-credential":
        return "The email or password is incorrect.";
      case "auth/operation-not-allowed":
        return "Email/password sign-in is not enabled in Firebase Authentication.";
      case "permission-denied":
      case "firestore/permission-denied":
        return "Firestore denied access. Your Firestore rules need to allow signed-in users to create their own profile.";
      default:
        return error.message || "Something went wrong. Please try again.";
    }
  }

  if (error instanceof Error && error.message.trim()) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [session, setSession] = useState<AuthSession | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);
  const [isAuthBusy, setIsAuthBusy] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!firebaseUser) {
        setCurrentUser(null);
        setSession(null);
        setIsHydrated(true);
        return;
      }

      try {
        const snapshot = await getDoc(getUserRef(firebaseUser.uid));

        if (!snapshot.exists()) {
          await signOut(auth);
          setCurrentUser(null);
          setSession(null);
          setIsHydrated(true);
          return;
        }

        const user = normalizeUser(snapshot.data() as AuthUser);
        setCurrentUser(user);
        setSession(toSession(user));
      } catch {
        setCurrentUser(null);
        setSession(null);
      } finally {
        setIsHydrated(true);
      }
    });

    return unsubscribe;
  }, []);

  const login = useCallback(async (email: string, password: string, role: UserRole): Promise<LoginResult> => {
    setIsAuthBusy(true);

    try {
      const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
      const snapshot = await getDoc(getUserRef(credential.user.uid));

      if (!snapshot.exists()) {
        await signOut(auth);
        return {
          success: false,
          message: "We found the account, but the AgroPlus profile is missing."
        };
      }

      const user = normalizeUser(snapshot.data() as AuthUser);

      if (user.role !== role) {
        await signOut(auth);
        return {
          success: false,
          message: `This account is registered as a ${user.role}. Please use the correct sign-in tab.`
        };
      }

      setCurrentUser(user);
      setSession(toSession(user));
      return { success: true, role: user.role };
    } catch (error) {
      return {
        success: false,
        message: getFirebaseMessage(error)
      };
    } finally {
      setIsAuthBusy(false);
    }
  }, []);

  const logout = useCallback(async () => {
    await signOut(auth);
    setCurrentUser(null);
    setSession(null);
  }, []);

  const registerBuyer = useCallback(async (input: BuyerRegistrationInput): Promise<LoginResult> => {
    setIsAuthBusy(true);

    try {
      const credential = await createUserWithEmailAndPassword(auth, input.email.trim(), input.password);
      await updateProfile(credential.user, { displayName: input.name });

      const buyer: BuyerAccount = {
        id: credential.user.uid,
        role: "buyer",
        email: input.email.trim(),
        name: input.name,
        phone: input.phone,
        membership: DEFAULT_MEMBERSHIP,
        addresses: defaultBuyerAddresses
      };

      await setDoc(getUserRef(buyer.id), buyer);
      setCurrentUser(buyer);
      setSession(toSession(buyer));
      return { success: true, role: "buyer" };
    } catch (error) {
      if (auth.currentUser) {
        await deleteUser(auth.currentUser).catch(() => undefined);
      }

      return {
        success: false,
        message: getFirebaseMessage(error)
      };
    } finally {
      setIsAuthBusy(false);
    }
  }, []);

  const registerFarmer = useCallback(async (input: FarmerRegistrationInput): Promise<LoginResult> => {
    setIsAuthBusy(true);

    try {
      const credential = await createUserWithEmailAndPassword(auth, input.email.trim(), input.password);
      await updateProfile(credential.user, { displayName: input.name });

      const farmer: FarmerAccount = {
        id: credential.user.uid,
        role: "farmer",
        email: input.email.trim(),
        name: input.name,
        phone: input.phone,
        address: input.address,
        farmLocation: input.farmLocation,
        farmName: input.farmName,
        memberSince: new Date().getFullYear().toString(),
        farmType: "AgroPlus marketplace farmer"
      };

      await setDoc(getUserRef(farmer.id), farmer);
      setCurrentUser(farmer);
      setSession(toSession(farmer));
      return { success: true, role: "farmer" };
    } catch (error) {
      if (auth.currentUser) {
        await deleteUser(auth.currentUser).catch(() => undefined);
      }

      return {
        success: false,
        message: getFirebaseMessage(error)
      };
    } finally {
      setIsAuthBusy(false);
    }
  }, []);

  const updateBuyerProfile = useCallback(async (input: BuyerProfileInput) => {
    if (!currentUser || currentUser.role !== "buyer") {
      return;
    }

    const nextBuyer: BuyerAccount = {
      ...currentUser,
      name: input.name,
      phone: input.phone
    };

    await updateDoc(getUserRef(currentUser.id), {
      name: nextBuyer.name,
      phone: nextBuyer.phone
    });
    setCurrentUser(nextBuyer);
    setSession(toSession(nextBuyer));
  }, [currentUser]);

  const addBuyerAddress = useCallback(async (input: Omit<Address, "id">) => {
    if (!currentUser || currentUser.role !== "buyer") {
      return;
    }

    const nextAddress: Address = {
      ...input,
      id: buildAddressId(input)
    };
    const dedupedAddresses = [
      nextAddress,
      ...currentUser.addresses.filter(
        (address) =>
          !(
            address.line1 === nextAddress.line1 &&
            address.city === nextAddress.city &&
            address.pinCode === nextAddress.pinCode
          )
      )
    ];

    const nextBuyer: BuyerAccount = {
      ...currentUser,
      addresses: dedupedAddresses
    };

    await updateDoc(getUserRef(currentUser.id), { addresses: dedupedAddresses });
    setCurrentUser(nextBuyer);
  }, [currentUser]);

  const updateFarmerProfile = useCallback(async (input: Omit<FarmerRegistrationInput, "email" | "password">) => {
    if (!currentUser || currentUser.role !== "farmer") {
      return;
    }

    const nextFarmer: FarmerAccount = {
      ...currentUser,
      name: input.name,
      phone: input.phone,
      address: input.address,
      farmLocation: input.farmLocation,
      farmName: input.farmName
    };

    await updateDoc(getUserRef(currentUser.id), {
      name: nextFarmer.name,
      phone: nextFarmer.phone,
      address: nextFarmer.address,
      farmLocation: nextFarmer.farmLocation,
      farmName: nextFarmer.farmName
    });
    setCurrentUser(nextFarmer);
    setSession(toSession(nextFarmer));
  }, [currentUser]);

  const currentBuyer = currentUser?.role === "buyer" ? currentUser : null;
  const currentFarmer = currentUser?.role === "farmer" ? currentUser : null;

  const value = useMemo(
    () => ({
      session,
      isHydrated,
      isAuthBusy,
      currentUser,
      currentBuyer,
      currentFarmer,
      login,
      logout,
      registerBuyer,
      registerFarmer,
      updateBuyerProfile,
      addBuyerAddress,
      updateFarmerProfile
    }),
    [
      addBuyerAddress,
      currentBuyer,
      currentFarmer,
      currentUser,
      isAuthBusy,
      isHydrated,
      login,
      logout,
      registerBuyer,
      registerFarmer,
      session,
      updateBuyerProfile,
      updateFarmerProfile
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
};
