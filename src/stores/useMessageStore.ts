import { create } from 'zustand'

interface UnreadCount {
  total: number
  announcement: number
  notification: number
  message: number
}

interface MessageState {
  unreadCount: UnreadCount
  setUnreadCount: (count: UnreadCount) => void
  clearUnread: () => void
}

const DEFAULT_COUNT: UnreadCount = { total: 0, announcement: 0, notification: 0, message: 0 }

export const useMessageStore = create<MessageState>()((set) => ({
  unreadCount: DEFAULT_COUNT,
  setUnreadCount: (unreadCount) => set({ unreadCount }),
  clearUnread: () => set({ unreadCount: DEFAULT_COUNT }),
}))
