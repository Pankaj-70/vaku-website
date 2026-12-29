// A screenshot of the app's home screen inside a phone frame with side buttons.
const key = "absolute w-1.5 bg-[#8b93a3]";

export default function PhoneMock() {
  return (
    <div className="relative mx-auto w-[19rem] max-w-full">
      <span aria-hidden className={`${key} -left-1 top-28 h-12 rounded-l-md`} />
      <span aria-hidden className={`${key} -left-1 top-44 h-12 rounded-l-md`} />
      <span aria-hidden className={`${key} -right-1 top-36 h-20 rounded-r-md`} />
      <div className="relative rounded-[3.25rem] bg-[#8b93a3] p-[3px] shadow-[0_40px_90px_-25px_rgba(107,179,255,0.6)]">
        <div className="overflow-hidden rounded-[3.05rem] border-[9px] border-[#050505] bg-[#121212]">
          <img src="/images/vaku-home.jpg" alt="Vaku home screen with a photo search bar and photo grid" width={864} height={1920} className="block h-auto w-full" />
        </div>
      </div>
    </div>
  );
}
