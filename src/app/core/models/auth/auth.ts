import { Permission } from "../security/permission";

export interface DataToken {
  token: string;
  isFirstUser: boolean;
  role: string;
  agencyKey: string;
  nom: string;
  photo: string;
  signature: string;
  profile: string;
  refreshToken: string;
}

export interface RateToken {
  isRatetUser: boolean;
}
export interface SignatureToken { src: any; }
export interface ProfilToken { src: any; }
export interface CvToken { src: any; }

export interface PermissionToken {
  permission: Permission;
}
export interface LockedToken {
  date: any;
}
export interface ValidateurToken {
  permission: string;
  paths: any[]
}

export interface VerifyData {
  email: string;
  pathRedirectUrl: string;
}

export interface ResetToken {
  aud: string;
  jti: string;
  iat: number;
  nbf: number;
  exp: number;
  sub: string;
  email: string;
  scopes: any[];
}

export interface ResetData {
  password: string;
  password_confirm: string;
  user: string;
}
