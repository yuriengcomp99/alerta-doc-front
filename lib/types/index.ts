export type UserRole = "USER" | "ADMIN";

export type AuthUser = {
  id: string;
  email: string;
  name: string | null;
  role: UserRole;
};

export type TokenPair = {
  accessToken: string;
  refreshToken: string;
  accessExpiresAt: string;
  refreshExpiresAt: string;
};

export type AuthResult = {
  user: AuthUser;
  tokens: TokenPair;
};

export type DocumentStatus = "DRAFT" | "PENDING" | "APPROVED" | "REJECTED";

export type Document = {
  id: string;
  title: string;
  description: string | null;
  status: DocumentStatus;
  fileUrl: string | null;
  expiresAt: string | null;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
};

export type Notification = {
  id: string;
  msg: string;
  read: boolean;
  createdAt: string;
};

export type ApiErrorBody = {
  error: {
    message: string;
    code?: string;
  };
};
