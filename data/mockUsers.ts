import { User } from "@/types";

export const mockUsers: User[] = [
  {
    id: "1",
    email: "admin@example.com",
    name: "Admin User",
    avatar: "https://via.placeholder.com/200",
    isAdmin: true,
  },
  {
    id: "2",
    email: "user@example.com",
    name: "John Doe",
    avatar: "https://via.placeholder.com/200",
    isAdmin: false,
  },
];

export const getCurrentUser = (): User | null => {
  // In a real app, this would check authentication state
  // For mock, return the first non-admin user
  return mockUsers.find((u) => !u.isAdmin) || null;
};

export const getUserById = (id: string): User | undefined => {
  return mockUsers.find((u) => u.id === id);
};

