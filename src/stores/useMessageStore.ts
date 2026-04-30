import { create } from 'zustand'
<<<<<<< HEAD

interface UnreadCount {
  total: number
  announcement: number
  notification: number
  message: number
}
=======
import type { UnreadCount } from '@/types/platform/message'
>>>>>>> fuzhaojian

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
