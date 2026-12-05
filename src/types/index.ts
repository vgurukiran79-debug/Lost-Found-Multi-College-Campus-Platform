export type ItemType = 'lost' | 'found';

export type ItemStatus = 'active' | 'claimed' | 'recovered';

export type ItemCategory =
  | 'Electronics'
  | 'ID Cards'
  | 'Wallets & Money'
  | 'Books & Notes'
  | 'Bags'
  | 'Keys'
  | 'Accessories'
  | 'Documents'
  | 'Other';

export type ClaimStatus = 'Pending' | 'Approved' | 'Rejected' | 'Completed';

export type UserRole = 'Student' | 'Faculty' | 'Admin';

export type ContactPreference =
  | 'Campus Help Desk Handoff'
  | 'In-App Message Only'
  | 'College Email Relay'
  | 'Department Office Pickup';

export interface ItemReport {
  id: string;
  title: string;
  type: ItemType;
  status: ItemStatus;
  category: ItemCategory;
  description: string;
  college: string;
  location: string;
  date: string; // YYYY-MM-DD incident date
  createdAt: string; // ISO timestamp
  imageUrl?: string; // Bundled asset path or uploaded data URL
  visualVariant?: string; // Fallback studio illustration key
  contactPreference: ContactPreference;
  additionalDetails?: string;
  reporterId: string;
  reporterName: string;
  reporterRole: UserRole;
  reporterCollege: string;
}

export interface ClaimRecord {
  id: string;
  itemId: string;
  itemTitle: string;
  itemType: ItemType;
  itemCollege: string;
  itemLocation: string;
  claimantId: string;
  claimantName: string;
  claimantEmail: string;
  claimantCollege: string;
  proofDescription: string;
  pickupPreference: string;
  submittedAt: string;
  status: ClaimStatus;
  adminNote?: string;
}

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  college: string;
  department: string;
  campusIdCode: string;
  joinedAt: string;
  status: 'Active' | 'Suspended';
  preferences: {
    emailAlerts: boolean;
    campusDigest: boolean;
    hideEmailOnPosts: boolean;
  };
}

export interface ActivityEvent {
  id: string;
  actorName: string;
  actorRole: UserRole;
  action: string;
  targetTitle: string;
  college: string;
  timestamp: string;
  kind: 'report' | 'claim' | 'recovery' | 'moderation' | 'account';
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant: 'success' | 'info' | 'warning' | 'error';
}
