import { auth } from '@clerk/nextjs/server';
import { connect } from '../mongodb/mongoose';
import User from '../models/user.model';

export async function getAssistantSession(options = {}) {
  const { requireAuth = false } = options;
  const { userId } = await auth();

  if (!userId) {
    if (requireAuth) {
      throw new Error('UNAUTHORIZED');
    }

    return {
      clerkId: '',
      role: 'guest',
      dbUser: null,
      isGuest: true,
    };
  }

  await connect();

  const dbUser = await User.findOne({ clerkId: userId }).lean();
  const role = dbUser?.isAdmin ? 'admin' : 'user';

  return {
    clerkId: userId,
    role,
    dbUser,
    isGuest: false,
  };
}

export async function requireAssistantUser() {
  return getAssistantSession({ requireAuth: true });
}
