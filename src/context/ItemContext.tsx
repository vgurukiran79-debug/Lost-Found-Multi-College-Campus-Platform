import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { SAMPLE_ACTIVITY, SAMPLE_CLAIMS, SAMPLE_ITEMS } from '../data/sampleItems';
import {
  ActivityEvent,
  ClaimRecord,
  ClaimStatus,
  ContactPreference,
  DemoUser,
  ItemCategory,
  ItemReport,
  ItemStatus,
  ItemType,
} from '../types';
import { generateDemoId, readStorage, STORAGE_KEYS, writeStorage } from '../utils/storage';
import { useAuth } from './AuthContext';

export interface NewReportInput {
  title: string;
  type: ItemType;
  category: ItemCategory;
  description: string;
  college: string;
  location: string;
  date: string;
  imageUrl?: string;
  contactPreference: ContactPreference;
  additionalDetails?: string;
}

export interface NewClaimInput {
  item: ItemReport;
  proofDescription: string;
  pickupPreference: string;
  claimantName?: string;
  claimantEmail?: string;
  claimantCollege?: string;
}

interface ItemContextValue {
  items: ItemReport[];
  claims: ClaimRecord[];
  activity: ActivityEvent[];
  addItem: (input: NewReportInput, reporter?: DemoUser | null) => ItemReport;
  updateItem: (id: string, patch: Partial<ItemReport>) => void;
  deleteItem: (id: string) => void;
  updateItemStatus: (id: string, status: ItemStatus) => void;
  submitClaim: (input: NewClaimInput, claimant?: DemoUser | null) => ClaimRecord;
  updateClaimStatus: (claimId: string, status: ClaimStatus, adminNote?: string) => void;
  getItemById: (id: string) => ItemReport | undefined;
  resetAllDemoData: () => void;
}

const ItemContext = createContext<ItemContextValue | undefined>(undefined);

function bootstrapStorage() {
  const alreadySeeded = readStorage<boolean>(STORAGE_KEYS.SEEDED, false);
  const storedItems = readStorage<unknown>(STORAGE_KEYS.ITEMS, null);
  const storedClaims = readStorage<unknown>(STORAGE_KEYS.CLAIMS, null);
  const storedActivity = readStorage<unknown>(STORAGE_KEYS.ACTIVITY, null);

  if (!alreadySeeded || !Array.isArray(storedItems)) {
    writeStorage(STORAGE_KEYS.ITEMS, SAMPLE_ITEMS);
    writeStorage(STORAGE_KEYS.CLAIMS, SAMPLE_CLAIMS);
    writeStorage(STORAGE_KEYS.ACTIVITY, SAMPLE_ACTIVITY);
    writeStorage(STORAGE_KEYS.SEEDED, true);
    return {
      items: SAMPLE_ITEMS,
      claims: SAMPLE_CLAIMS,
      activity: SAMPLE_ACTIVITY,
    };
  }

  return {
    items: storedItems as ItemReport[],
    claims: Array.isArray(storedClaims) ? (storedClaims as ClaimRecord[]) : SAMPLE_CLAIMS,
    activity: Array.isArray(storedActivity) ? (storedActivity as ActivityEvent[]) : SAMPLE_ACTIVITY,
  };
}

export function ItemProvider({ children }: { children: React.ReactNode }) {
  const { user, resetUsersToSeed } = useAuth();
  const [initial] = useState(() => bootstrapStorage());

  const [items, setItems] = useState<ItemReport[]>(initial.items);
  const [claims, setClaims] = useState<ClaimRecord[]>(initial.claims);
  const [activity, setActivity] = useState<ActivityEvent[]>(initial.activity);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.ITEMS, items);
  }, [items]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.CLAIMS, claims);
  }, [claims]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.ACTIVITY, activity);
  }, [activity]);

  const appendActivity = useCallback((entry: Omit<ActivityEvent, 'id' | 'timestamp'>) => {
    const next: ActivityEvent = {
      ...entry,
      id: generateDemoId('ACT'),
      timestamp: new Date().toISOString(),
    };
    setActivity((prev) => [next, ...prev.slice(0, 49)]);
  }, []);

  const addItem = useCallback(
    (input: NewReportInput, reporter?: DemoUser | null): ItemReport => {
      const actor = reporter ?? user;
      const newItem: ItemReport = {
        id: generateDemoId('LF'),
        title: input.title.trim(),
        type: input.type,
        status: 'active',
        category: input.category,
        description: input.description.trim(),
        college: input.college,
        location: input.location.trim(),
        date: input.date,
        createdAt: new Date().toISOString(),
        imageUrl: input.imageUrl,
        visualVariant: input.category.toLowerCase().replace(/[^a-z]+/g, '-'),
        contactPreference: input.contactPreference,
        additionalDetails: input.additionalDetails?.trim() || undefined,
        reporterId: actor?.id ?? 'USR-101',
        reporterName: actor?.name ?? 'Aarav Kulkarni (Demo Guest)',
        reporterRole: actor?.role ?? 'Student',
        reporterCollege: actor?.college ?? input.college,
      };
      setItems((prev) => [newItem, ...prev]);
      appendActivity({
        actorName: newItem.reporterName,
        actorRole: newItem.reporterRole,
        action: newItem.type === 'lost' ? 'Reported lost item' : 'Reported found item',
        targetTitle: newItem.title,
        college: newItem.college,
        kind: 'report',
      });
      return newItem;
    },
    [user, appendActivity]
  );

  const updateItem = useCallback(
    (id: string, patch: Partial<ItemReport>) => {
      setItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, ...patch } : item))
      );
      const target = items.find((i) => i.id === id);
      if (target) {
        appendActivity({
          actorName: user?.name ?? target.reporterName,
          actorRole: user?.role ?? target.reporterRole,
          action: 'Updated report details for',
          targetTitle: patch.title ?? target.title,
          college: patch.college ?? target.college,
          kind: 'report',
        });
      }
    },
    [items, user, appendActivity]
  );

  const deleteItem = useCallback(
    (id: string) => {
      const target = items.find((i) => i.id === id);
      setItems((prev) => prev.filter((item) => item.id !== id));
      if (target) {
        appendActivity({
          actorName: user?.name ?? 'Campus Moderator',
          actorRole: user?.role ?? 'Admin',
          action: 'Removed listing',
          targetTitle: target.title,
          college: target.college,
          kind: 'moderation',
        });
      }
    },
    [items, user, appendActivity]
  );

  const updateItemStatus = useCallback(
    (id: string, status: ItemStatus) => {
      const target = items.find((i) => i.id === id);
      setItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      );
      if (target) {
        appendActivity({
          actorName: user?.name ?? 'Campus Coordinator',
          actorRole: user?.role ?? 'Admin',
          action: status === 'recovered' ? 'Marked recovered' : `Updated status (${status}) for`,
          targetTitle: target.title,
          college: target.college,
          kind: status === 'recovered' ? 'recovery' : 'moderation',
        });
      }
    },
    [items, user, appendActivity]
  );

  const submitClaim = useCallback(
    (input: NewClaimInput, claimant?: DemoUser | null): ClaimRecord => {
      const actor = claimant ?? user;
      const newClaim: ClaimRecord = {
        id: generateDemoId('CLM'),
        itemId: input.item.id,
        itemTitle: input.item.title,
        itemType: input.item.type,
        itemCollege: input.item.college,
        itemLocation: input.item.location,
        claimantId: actor?.id ?? 'USR-101',
        claimantName: input.claimantName?.trim() || actor?.name || 'Aarav Kulkarni (Demo)',
        claimantEmail: input.claimantEmail?.trim() || actor?.email || 'aarav.kulkarni@rvce.demo.edu',
        claimantCollege: input.claimantCollege || actor?.college || input.item.college,
        proofDescription: input.proofDescription.trim(),
        pickupPreference: input.pickupPreference.trim(),
        submittedAt: new Date().toISOString(),
        status: 'Pending',
      };
      setClaims((prev) => [newClaim, ...prev]);
      appendActivity({
        actorName: newClaim.claimantName,
        actorRole: actor?.role ?? 'Student',
        action: 'Submitted ownership claim for',
        targetTitle: input.item.title,
        college: input.item.college,
        kind: 'claim',
      });
      return newClaim;
    },
    [user, appendActivity]
  );

  const updateClaimStatus = useCallback(
    (claimId: string, status: ClaimStatus, adminNote?: string) => {
      const targetClaim = claims.find((c) => c.id === claimId);
      setClaims((prev) =>
        prev.map((c) =>
          c.id === claimId
            ? { ...c, status, adminNote: adminNote !== undefined ? adminNote : c.adminNote }
            : c
        )
      );
      if (targetClaim) {
        if (status === 'Completed') {
          setItems((prev) =>
            prev.map((item) =>
              item.id === targetClaim.itemId ? { ...item, status: 'recovered' } : item
            )
          );
        } else if (status === 'Approved') {
          setItems((prev) =>
            prev.map((item) =>
              item.id === targetClaim.itemId ? { ...item, status: 'claimed' } : item
            )
          );
        }
        appendActivity({
          actorName: user?.name ?? 'Rohan Shetty',
          actorRole: user?.role ?? 'Admin',
          action: `${status} claim for`,
          targetTitle: targetClaim.itemTitle,
          college: targetClaim.itemCollege,
          kind: status === 'Completed' ? 'recovery' : 'moderation',
        });
      }
    },
    [claims, user, appendActivity]
  );

  const getItemById = useCallback(
    (id: string) => items.find((item) => item.id === id),
    [items]
  );

  const resetAllDemoData = useCallback(() => {
    writeStorage(STORAGE_KEYS.ITEMS, SAMPLE_ITEMS);
    writeStorage(STORAGE_KEYS.CLAIMS, SAMPLE_CLAIMS);
    writeStorage(STORAGE_KEYS.ACTIVITY, SAMPLE_ACTIVITY);
    writeStorage(STORAGE_KEYS.SEEDED, true);
    setItems(SAMPLE_ITEMS);
    setClaims(SAMPLE_CLAIMS);
    setActivity(SAMPLE_ACTIVITY);
    resetUsersToSeed();
  }, [resetUsersToSeed]);

  return (
    <ItemContext.Provider
      value={{
        items,
        claims,
        activity,
        addItem,
        updateItem,
        deleteItem,
        updateItemStatus,
        submitClaim,
        updateClaimStatus,
        getItemById,
        resetAllDemoData,
      }}
    >
      {children}
    </ItemContext.Provider>
  );
}

export function useItems() {
  const ctx = useContext(ItemContext);
  if (!ctx) throw new Error('useItems must be used within ItemProvider');
  return ctx;
}
