import { openDB, DBSchema, IDBPDatabase } from 'idb';

interface ClientPost {
  id: string;
  userId: string;
  username: string;
  title: string;
  description: string;
  imageUrl: string;
  createdAt: number;
}

export interface UserAccount {
  id: string;
  username: string;
  fullName: string;
  email?: string;
  role: 'buyer' | 'vendor' | 'admin';
  isEnterprise: boolean;
  strikes: number;
  isBanned: boolean;
  banReason?: string;
  balance: number;
  isVerified: boolean;
  is2FAEnabled?: boolean;
  vantageBalance: number;
  vantageWalletAddress?: string;
  agreedToTerms: boolean;
  createdAt: number;
}

export interface CoinSettings {
  id: 'global';
  coinValue: number;
  totalSupply: number;
  circulatingSupply: number;
  boardroomsEnabled: boolean;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: number;
  isRead: boolean;
}

export interface EscrowTransaction {
  id: string;
  buyerId: string;
  vendorId: string;
  amount: number;
  status: 'pending' | 'held' | 'released' | 'cancelled';
  commissionRate: number;
  isEnterpriseDirect: boolean;
  createdAt: number;
  updatedAt: number;
}

interface UserProfile {
  id: string;
  username: string;
  fullName: string;
  avatarUrl?: string;
}

export interface ChatMessage {
  id: string;
  userId: string;
  username: string;
  content: string;
  timestamp: number;
  isRedacted?: boolean;
}

export interface BoardroomMessage {
  id: string;
  roomId: 'sellers' | 'buyers';
  userId: string;
  username: string;
  content: string;
  timestamp: number;
}

export interface SupportTicket {
  id: string;
  userId: string;
  subject: string;
  status: 'open' | 'closed';
  createdAt: number;
}

interface ClientDB extends DBSchema {
  posts: {
    key: string;
    value: ClientPost;
    indexes: { 'by-user': string };
  };
  profiles: {
    key: string;
    value: UserProfile;
  };
  messages: {
    key: string;
    value: Message;
  };
  transactions: {
    key: string;
    value: EscrowTransaction;
    indexes: { 'by-buyer': string; 'by-vendor': string };
  };
  users: {
    key: string;
    value: UserAccount;
    indexes: { 'by-username': string };
  };
  coin_settings: {
    key: string;
    value: CoinSettings;
  };
  system_settings: {
    key: string;
    value: { id: 'global', boardroomsEnabled: boolean };
  };
  community_chat: {
    key: string;
    value: ChatMessage;
  };
  support_tickets: {
    key: string;
    value: SupportTicket;
  };
  boardroom_messages: {
    key: string;
    value: BoardroomMessage;
  };
}

let dbPromise: Promise<IDBPDatabase<ClientDB>> | null = null;

export const getDB = () => {
  if (!dbPromise) {
    dbPromise = openDB<ClientDB>('vantage-client-db-v4', 1, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('posts')) {
          const postStore = db.createObjectStore('posts', { keyPath: 'id' });
          postStore.createIndex('by-user', 'userId');
        }
        if (!db.objectStoreNames.contains('profiles')) db.createObjectStore('profiles', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('messages')) db.createObjectStore('messages', { keyPath: 'id' });
        
        if (!db.objectStoreNames.contains('transactions')) {
          const txStore = db.createObjectStore('transactions', { keyPath: 'id' });
          txStore.createIndex('by-buyer', 'buyerId');
          txStore.createIndex('by-vendor', 'vendorId');
        }

        if (!db.objectStoreNames.contains('users')) {
          const userStore = db.createObjectStore('users', { keyPath: 'id' });
          userStore.createIndex('by-username', 'username');
        }

        if (!db.objectStoreNames.contains('coin_settings')) db.createObjectStore('coin_settings', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('community_chat')) db.createObjectStore('community_chat', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('support_tickets')) db.createObjectStore('support_tickets', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('boardroom_messages')) db.createObjectStore('boardroom_messages', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('system_settings')) db.createObjectStore('system_settings', { keyPath: 'id' });
      },
    });
  }
  return dbPromise;
};

export const savePost = async (post: ClientPost) => {
  const db = await getDB();
  await db.put('posts', post);
};

export const getPosts = async () => {
  const db = await getDB();
  return db.getAll('posts');
};

export const getUserPosts = async (userId: string) => {
  const db = await getDB();
  return db.getAllFromIndex('posts', 'by-user', userId);
};

export const deletePost = async (id: string) => {
  const db = await getDB();
  await db.delete('posts', id);
};

export const saveProfile = async (profile: UserProfile) => {
  const db = await getDB();
  await db.put('profiles', profile);
};

export const getProfile = async (id: string) => {
  const db = await getDB();
  return db.get('profiles', id);
};

export const saveMessage = async (message: Message) => {
  const db = await getDB();
  await db.put('messages', message);
};

export const getMessages = async (userId1: string, userId2: string) => {
  const db = await getDB();
  const allMessages = await db.getAll('messages');
  return allMessages.filter(m => 
    (m.senderId === userId1 && m.receiverId === userId2) || 
    (m.senderId === userId2 && m.receiverId === userId1)
  ).sort((a, b) => a.timestamp - b.timestamp);
};

export const saveTransaction = async (tx: EscrowTransaction) => {
  const db = await getDB();
  await db.put('transactions', tx);
};

export const getTransactions = async () => {
  const db = await getDB();
  return db.getAll('transactions');
};

export const saveUser = async (user: UserAccount) => {
  const db = await getDB();
  await db.put('users', user);
};

export const getUsers = async () => {
  const db = await getDB();
  return db.getAll('users');
};

export const getAllUsers = getUsers;

export const deleteUser = async (id: string) => {
  const db = await getDB();
  await db.delete('users', id);
};

export const getUserById = async (id: string) => {
  const db = await getDB();
  return db.get('users', id);
};

export const getUserByUsername = async (username: string) => {
  const db = await getDB();
  return db.getFromIndex('users', 'by-username', username);
};

export const getCoinSettings = async (): Promise<CoinSettings> => {
  const db = await getDB();
  let settings = await db.get('coin_settings', 'global');
  if (!settings) {
    settings = {
      id: 'global',
      coinValue: 0.60,
      totalSupply: 100000,
      circulatingSupply: 0,
      boardroomsEnabled: true
    };
    await db.put('coin_settings', settings);
  }
  return settings;
};

export const saveCoinSettings = async (settings: CoinSettings) => {
  const db = await getDB();
  await db.put('coin_settings', settings);
};

export const getSystemSettings = async () => {
  const db = await getDB();
  let settings = await db.get('system_settings', 'global');
  if (!settings) {
    settings = { id: 'global', boardroomsEnabled: true };
    await db.put('system_settings', settings);
  }
  return settings;
};

export const saveSystemSettings = async (settings: { id: 'global', boardroomsEnabled: boolean }) => {
  const db = await getDB();
  await db.put('system_settings', settings);
};

export const saveChatMessage = async (msg: ChatMessage) => {
  const db = await getDB();
  await db.put('community_chat', msg);
};

export const getChatMessages = async () => {
  const db = await getDB();
  const msgs = await db.getAll('community_chat');
  return msgs.sort((a, b) => a.timestamp - b.timestamp);
};

export const clearChat = async () => {
  const db = await getDB();
  await db.clear('community_chat');
};

export const saveSupportTicket = async (ticket: SupportTicket) => {
  const db = await getDB();
  await db.put('support_tickets', ticket);
};

export const getSupportTickets = async (userId?: string) => {
  const db = await getDB();
  const tickets = await db.getAll('support_tickets');
  if (userId) return tickets.filter(t => t.userId === userId);
  return tickets;
};

export const saveBoardroomMessage = async (msg: BoardroomMessage) => {
  const db = await getDB();
  await db.put('boardroom_messages', msg);
};

export const getBoardroomMessages = async (roomId: 'sellers' | 'buyers') => {
  const db = await getDB();
  const allMessages = await db.getAll('boardroom_messages');
  return allMessages
    .filter(m => m.roomId === roomId)
    .sort((a, b) => a.timestamp - b.timestamp);
};

export const getWallet = async (userId: string) => {
  const user = await getUserById(userId);
  if (!user) return null;
  return {
    balance: user.balance,
    vantageBalance: user.vantageBalance || 0
  };
};

export const updateWallet = async (userId: string, updates: { balance?: number; vantageBalance?: number }) => {
  const user = await getUserById(userId);
  if (!user) return;
  
  if (updates.balance !== undefined) user.balance = updates.balance;
  if (updates.vantageBalance !== undefined) user.vantageBalance = updates.vantageBalance;
  
  await saveUser(user);
};
