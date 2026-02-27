"use client";

export default function UserInfo({ user }) {
  if (!user) return null;

  return (
    <div className="relative rounded-2xl overflow-hidden mb-8">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-600" />

      {/* Glow Effects */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-white/15 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-white/15 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative px-6 py-8 sm:px-8 sm:py-10 flex items-center gap-5">
        {/* Avatar */}
        {user.image ? (
          <img
            src={user.image}
            alt={user.name || "User"}
            className="w-14 h-14 rounded-full border-2 border-white/30 shadow-lg"
          />
        ) : (
          <div className="w-14 h-14 rounded-full border-2 border-white/30 bg-white/20 flex items-center justify-center text-white text-xl font-bold shadow-lg">
            {(user.name || user.email || "U").charAt(0).toUpperCase()}
          </div>
        )}

        {/* Info */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">
            Welcome back, {user.name?.split(" ")[0] || "Student"}
          </h1>
          <p className="text-white/70 text-sm mt-1">{user.email}</p>
        </div>
      </div>
    </div>
  );
}
