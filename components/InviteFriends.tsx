"use client";

export default function InviteFriends() {
  const share = () => {
    const text = `I'm on Metro Mates, looking for people to ride the metro to college with. Join me: ${window.location.origin}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <button onClick={share} className="btn-sketch px-6 py-3 text-lg font-bold cursor-pointer">
      Invite on WhatsApp ➜
    </button>
  );
}
