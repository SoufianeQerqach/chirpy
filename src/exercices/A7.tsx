interface User {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  bio: string;
}

interface UserCardProps {
  user: User;
}

export function UserCard({ user }: UserCardProps) {
  return (
    <article>
      <UserIdentity user={user} />
      <UserActions userId={user.id} />
    </article>
  );
}

interface UserIdentityProps {
  user: User;
}

export function UserIdentity({ user }: UserIdentityProps) {
  return (
    <div>
      <img src={user.avatarUrl} alt="" />
      <div>
        <strong>{user.displayName}</strong>
        <span>@{user.username}</span>
        <p>{user.bio}</p>
      </div>
    </div>
  );
}

interface UserActionsProps {
  userId: string;
}

export function UserActions({ userId }: UserActionsProps) {
  return (
    <div data-user-id={userId}>
      <button type="button">Suivre</button>
      <button type="button">Message</button>
    </div>
  );
}
