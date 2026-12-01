export function BackgroundDecor() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div
        className="animate-blob-a absolute -top-28 -left-24 h-[26rem] w-[26rem] rounded-full opacity-55 blur-3xl dark:opacity-30"
        style={{ background: 'radial-gradient(circle, #5EEAD4 0%, rgba(94, 234, 212, 0) 70%)' }}
      />
      <div
        className="animate-blob-b absolute top-1/3 -right-28 h-[30rem] w-[30rem] rounded-full opacity-50 blur-3xl dark:opacity-25"
        style={{ background: 'radial-gradient(circle, #14B8A6 0%, rgba(20, 184, 166, 0) 72%)' }}
      />
      <div
        className="animate-blob-c absolute -bottom-32 left-1/4 h-[24rem] w-[24rem] rounded-full opacity-50 blur-3xl dark:opacity-25"
        style={{ background: 'radial-gradient(circle, #CCFBF1 0%, rgba(204, 251, 241, 0) 70%)' }}
      />
    </div>
  );
}
