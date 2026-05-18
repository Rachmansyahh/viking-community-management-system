export type UserRole = "superadmin" | "korwil" | "member";

export type VikingUser = {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  korwil: string;
  subkorwil?: string;
  status: "approved" | "pending" | "blacklist";
  registeredAt: string;
};

const STORAGE_USERS_KEY = "viking_users";
const STORAGE_CURRENT_USER_KEY = "viking_current_user";

const defaultUsers: VikingUser[] = [
  {
    id: "VPC-0001",
    name: "Superadmin Pusat",
    email: "superadmin@viking.com",
    password: "superadmin",
    role: "superadmin",
    korwil: "Bandung Pusat",
    subkorwil: "",
    status: "approved",
    registeredAt: "01 Jan 2024",
  },
  {
    id: "VPC-0002",
    name: "Admin Korwil Cicadas",
    email: "korwil.cicadas@viking.com",
    password: "cicadas",
    role: "korwil",
    korwil: "Cicadas",
    subkorwil: "Subkorwil Asep Berlian",
    status: "approved",
    registeredAt: "01 Feb 2024",
  },
  {
    id: "VPC-0004",
    name: "Admin Korwil Garut",
    email: "korwil.garut@viking.com",
    password: "garut",
    role: "korwil",
    korwil: "Garut",
    subkorwil: "Subkorwil Garut Timur",
    status: "approved",
    registeredAt: "05 Mar 2024",
  },
  {
    id: "VPC-0005",
    name: "Admin Korwil Bogor",
    email: "korwil.bogor@viking.com",
    password: "bogor",
    role: "korwil",
    korwil: "Bogor",
    subkorwil: "Subkorwil Bogor Selatan",
    status: "approved",
    registeredAt: "10 Mar 2024",
  },
  {
    id: "VPC-0006",
    name: "Admin Korwil Cimahi",
    email: "korwil.cimahi@viking.com",
    password: "cimahi",
    role: "korwil",
    korwil: "Cimahi",
    subkorwil: "Subkorwil Cimahi Utara",
    status: "approved",
    registeredAt: "15 Mar 2024",
  },
  {
    id: "VPC-0003",
    name: "Member Biasa",
    email: "member@viking.com",
    password: "member",
    role: "member",
    korwil: "Cicadas",
    subkorwil: "Subkorwil Asep Berlian",
    status: "approved",
    registeredAt: "15 Mar 2024",
  },
];

const isBrowser = typeof window !== "undefined";

export function getUsers(): VikingUser[] {
  if (!isBrowser) return defaultUsers;

  try {
    const raw = localStorage.getItem(STORAGE_USERS_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(defaultUsers));
      return defaultUsers;
    }

    const storedUsers = JSON.parse(raw) as VikingUser[];
    const mergedUsers = [...storedUsers];

    for (const defaultUser of defaultUsers) {
      const exists = mergedUsers.some(
        (user) => user.id === defaultUser.id || user.email.toLowerCase() === defaultUser.email.toLowerCase()
      );
      if (!exists) {
        mergedUsers.push(defaultUser);
      }
    }

    if (mergedUsers.length !== storedUsers.length) {
      localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(mergedUsers));
    }

    return mergedUsers;
  } catch {
    return defaultUsers;
  }
}

export function saveUsers(users: VikingUser[]) {
  if (!isBrowser) return;
  localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users));
}

export function getCurrentUser(): VikingUser | null {
  if (!isBrowser) return null;

  try {
    const raw = localStorage.getItem(STORAGE_CURRENT_USER_KEY);
    return raw ? (JSON.parse(raw) as VikingUser) : null;
  } catch {
    return null;
  }
}

export function setCurrentUser(user: VikingUser) {
  if (!isBrowser) return;
  localStorage.setItem(STORAGE_CURRENT_USER_KEY, JSON.stringify(user));
}

export function logout() {
  if (!isBrowser) return;
  localStorage.removeItem(STORAGE_CURRENT_USER_KEY);
}

export function findUser(identifier: string): VikingUser | null {
  if (!identifier) return null;
  const normalized = identifier.trim().toLowerCase();
  const users = getUsers();

  const exactMatch = users.find(
    (user) => user.email.toLowerCase() === normalized || user.id.toLowerCase() === normalized
  );
  if (exactMatch) return exactMatch;

  if (normalized.includes("superadmin")) {
    return users.find((user) => user.role === "superadmin") ?? defaultUsers[0];
  }
  if (normalized.includes("korwil")) {
    return users.find((user) => user.role === "korwil") ?? defaultUsers[1];
  }
  if (normalized.includes("member")) {
    return users.find((user) => user.role === "member") ?? defaultUsers[2];
  }

  return null;
}

export function updateUserStatus(userId: string, status: VikingUser["status"]) {
  if (!isBrowser) return;
  const users = getUsers();
  const nextUsers = users.map((user) => (user.id === userId ? { ...user, status } : user));
  saveUsers(nextUsers);
}

export function registerUser(userData: Omit<VikingUser, "id" | "registeredAt">): VikingUser {
  const users = getUsers();
  const existingUser = users.find((user) => user.email.toLowerCase() === userData.email.toLowerCase());
  if (existingUser) {
    return existingUser;
  }

  const newUser: VikingUser = {
    ...userData,
    id: `VPC-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
    status: "pending",
    registeredAt: new Date().toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" }),
  };

  const nextUsers = [...users, newUser];
  saveUsers(nextUsers);
  return newUser;
}
