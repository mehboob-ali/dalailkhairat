import React from 'react';

function PageFrame({ children, headerAr, headerRo, pageNum, bannerAr, bannerRo, note, hasBismillah, isEndPage }) {
  return (
    <article className="w-full max-w-2xl min-h-[860px] bg-[#fffdfa] text-stone-900 shadow-2xl rounded-sm p-4 sm:p-6 flex flex-col justify-between border-2 border-stone-800 my-6 mx-auto">
      <div className="border border-stone-800 p-1 flex-1 flex flex-col justify-between">
        <div className="border border-stone-800 p-3 sm:p-5 flex-1 flex flex-col justify-between">
          {headerAr && (
            <header className="flex justify-between items-center border-b border-stone-400 pb-2 mb-3 text-xs font-semibold text-stone-700">
              <span className="font-arabic text-sm text-stone-900 dir-rtl font-bold">{headerAr}</span>
              <span className="font-cinzel text-sm text-stone-900 font-bold">{pageNum}</span>
              <span className="font-arabic text-base text-stone-900 dir-rtl">دَلَائِلُ الْخَيْرَاتِ</span>
            </header>
          )}
          {bannerAr && (
            <div className="mx-auto text-center border-2 border-double border-amber-800/60 rounded-full py-1.5 px-6 mb-4 bg-amber-50/60 max-w-md">
              <h2 className="font-arabic text-2xl font-bold text-emerald-950">{bannerAr}</h2>
              <p className="text-[11px] font-cinzel font-bold text-amber-900 tracking-wider uppercase">{bannerRo}</p>
            </div>
          )}
          {hasBismillah && (
            <div className="border-b border-stone-800 pb-2 mb-3 text-center">
              <div className="font-arabic text-2xl font-bold text-stone-950 dir-rtl">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ</div>
              <div className="text-[11.5px] text-stone-600 mt-0.5">Allah ke naam se shuru jo be-hadd meherban nihayat reham karne wala hai.</div>
            </div>
          )}
          {note && (
            <div className="text-center text-xs font-semibold text-amber-900 bg-amber-100/50 border border-amber-300 rounded py-1 px-3 mb-3">{note}</div>
          )}
          <div className="flex-1 flex flex-col justify-around">{children}</div>
          {isEndPage && (
            <div className="my-6 text-center">
              <div className="inline-block border-2 border-emerald-900/60 px-6 py-2 rounded-full bg-emerald-50/60 text-emerald-900 font-arabic text-2xl font-bold">بِحَمْدِ اللهِ تَمَّتْ</div>
              <p className="text-[11px] text-stone-600 font-cinzel mt-2 tracking-widest uppercase">Al-Hamdu Lillahi Rabbil 'Aalameen</p>
            </div>
          )}
          <footer className="flex justify-between items-center border-t border-stone-400 pt-2 mt-3 text-[11px] text-stone-600">
            <span>Dala'il al-Khayrat</span>
            <span className="font-cinzel text-xs font-bold text-stone-800">{headerRo || 'Mutarjam'}</span>
            <span>Al-Meezan Publishers</span>
          </footer>
        </div>
      </div>
    </article>
  );
}

function InterlinearRow({ ar, ro }) {
  return (
    <div className="border-b border-stone-800 pb-2.5 mb-2 text-center">
      <div className="font-arabic text-lg sm:text-xl font-bold text-stone-950 dir-rtl leading-loose">{ar}</div>
      <div className="text-xs sm:text-[12.5px] text-stone-700 leading-normal font-sans mt-0.5">{ro}</div>
    </div>
  );
}

export default function Part5() {
  return (
    <div className="p-4">
      <PageFrame headerAr="يَوْمُ الجُمُعَةِ / جُمُعَہ" headerRo="Yaum al-Jumu‘ah (Friday)" pageNum="134" bannerAr="پَانْچْوِیں مَنْزِل بَرُوز جُمُعَہ" bannerRo="Hizb 5 (Friday)">
        <InterlinearRow ar="اَللّٰهُمَّ إِنِّي أَسْأَلُكَ بِحَقِّكَ الْعَظِيمِ وَبِحَقِّ نُورِ وَجْهِكَ الْكَرِيمِ" ro="Ae Allah! Main Tujh se sawal karta hoon Tere azeem haqq ke waste se aur Tere noor-e-wajh ke tufail." />
      </PageFrame>
      <PageFrame headerAr="يَوْمُ السَّبْتِ / ہَفْتَہ" headerRo="Yaum as-Sabt (Saturday)" pageNum="163" bannerAr="چھَٹِی مَنْزِل بَرُوز ہَفْتَہ" bannerRo="Hizb 6 (Saturday)">
        <InterlinearRow ar="اَللّٰهُمَّ أَفْرِدْنِي لِمَا خَلَقْتَنِي لَهُ وَلَا تَشْغَلْنِي بِمَا تَكَفَّلْتَ لِي بِهِ" ro="Ae Allah! Mujhe sirf usi kaam ke liye yaksu farma jis ke liye Tu ne mujhe paida farmaya hai." />
        <InterlinearRow ar="يَا حَبِيبَنَا يَا سَيِّدَنَا مُحَمَّدُ! إِنَّا نَتَوَسَّلُ بِكَ إِلَى رَبِّكَ فَاشْفَعْ لَنَا" ro="Du'a-ut-Tawassul: Ae hamare habeeb Hazrat Muhammad ﷺ! Hum aap ko aap ke Rab ke huzoor waseela banate hain, pas hamari shafa’at farmaiye." />
      </PageFrame>
    </div>
  );
}