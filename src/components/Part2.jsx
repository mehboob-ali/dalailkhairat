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

export default function Part2() {
  return (


    <div className="min-h-screen bg-stone-950 text-stone-900 font-sans p-2 sm:p-6 flex flex-col items-center">
      {/* Font imports */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,700&family=Cinzel:wght@600;700&family=Scheherazade+New:wght@600;700&display=swap');
        .font-arabic { font-family: 'Amiri', 'Scheherazade New', serif; }
        .font-cinzel { font-family: 'Cinzel', serif; }
        .dir-rtl { direction: rtl; }
      `}</style>

      <main className="w-full flex flex-col items-center gap-10">
        
        {/* ================= PAGE 11 (Book Page 10): SANAD-E-IJAZAT (PART 1) ================= */}
        <PageContainer pageNum="۱۰" headerTitle="سَنَدِ اِجَازَت" headerRo="Sanad-e-Ijazat">
          <div className="mx-auto text-center border-2 border-double border-amber-800/60 rounded-full py-1.5 px-8 mb-4 bg-amber-50/60 max-w-sm">
            <h2 className="font-arabic text-2xl font-bold text-emerald-900">سَنَدِ اِجَازَتِ دَلَائِلِ الْخَيْرَاتِ</h2>
            <p className="text-[10px] font-cinzel font-bold text-amber-900 tracking-wider">
              Sanad-e-Ijazat Dalail-ul-Khairat
            </p>
          </div>

          <div className="flex-1 flex flex-col justify-around">
            <InterlinearRow
              ar="أَجَازَنِي الشَّيْخُ وَاصِفُ بْنُ مَنْظُورٍ رَحِمَهُ اللهُ تَعَالَى"
              ro="Mere Hazrat aur mere shaikh Wasif Manzoor Sahab (Rahimahullah) ne mujhe Dalail-ul-Khairat padhne ki"
            />
            <InterlinearRow
              ar="وَأَيْضًا"
              ro="ijazat marhamat farmai aur isi tarah"
            />
            <InterlinearRow
              ar="أَجَازَنِي الشَّيْخُ شَمْسُ الرَّحْمٰنِ أَدَامَ اللهُ بَرَكَاتِهِ"
              ro="mujhe ijazat di Maulana Shams-ur-Rahman Sahab ne, Allah Ta’ala un ki barkat ko dawam bakhshe,"
            />
            <InterlinearRow
              ar="وَمَتَّعَنَا بِطُولِ حَيَاتِهِ وَأَجَازَهُ الشَّيْخُ فَضْلُ مُحَمَّدٍ"
              ro="aur un ko lambi zindagi ata farma kar hamein un se mustafeed farmaye, aur unhein ijazat di Shaikh Fazl Muhammad ne,"
            />
            <InterlinearRow
              ar="وَأَجَازَهُ الشَّيْخُ مُحَمَّدُ قَمَرٍ (جُورَه شَرِيف) وَأَجَازَهُ"
              ro="aur unhein ijazat di Shaikh Muhammad Qamar Jorah Shareef walon ne, aur unhein ijazat di"
            />
            <InterlinearRow
              ar="الشَّيْخُ وَلِيُّ أَحْمَدَ (سَنْڈَا کِی بَابَاجِی) وَأَجَازَهُ الشَّيْخُ"
              ro="Shaikh Wali Ahmad al-ma’roof Sanda ke Babaji ne, aur unhein ijazat di"
            />
            <InterlinearRow
              ar="عَبْدُ الْحَقِّ عَنِ الشَّيْخِ عَلِيِّ بْنِ يُوسُفَ الْبَاشِلِيِّ"
              ro="Shaikh Abdul Haq ne, aur woh riwayat karte hain Shaikh Ali bin Yusuf al-Bashli"
            />
          </div>
        </PageContainer>

        {/* ================= PAGE 12 (Book Page 11): SANAD-E-IJAZAT (PART 2) ================= */}
        <PageContainer pageNum="۱۱" headerTitle="سَنَدِ اِجَازَت" headerRo="Sanad-e-Ijazat">
          <div className="flex-1 flex flex-col justify-around pt-2">
            <InterlinearRow
              ar="الْمَدَنِيِّ عَنِ الشَّيْخِ أَحْمَدَ بْنِ مُحَمَّدٍ الْمُدَّغِرِيِّ عَنِ"
              ro="al-Madani se, unhon ne Shaikh Ahmad bin Muhammad al-Muddaghiri se, aur woh riwayat karte hain"
            />
            <InterlinearRow
              ar="الشَّيْخِ مُحَمَّدِ بْنِ أَحْمَدَ الْمُثَنَّى عَنِ الشَّيْخِ أَحْمَدَ بْنِ"
              ro="Shaikh Muhammad bin Ahmad al-Muthanna se, aur woh riwayat karte hain Shaikh Ahmad bin"
            />
            <InterlinearRow
              ar="الْحَاجِّ عَنِ الشَّيْخِ أَحْمَدَ الْمُقْرِيِّ عَنِ الشَّيْخِ"
              ro="al-Hajj se, unhon ne Shaikh Ahmad al-Maqqari se, aur woh riwayat karte hain Shaikh"
            />
            <InterlinearRow
              ar="عَبْدِ الْقَادِرِ الْفَاسِيِّ عَنِ الشَّيْخِ أَحْمَدَ بْنِ أَبِي الْعَبَّاسِ"
              ro="Abdul Qadir al-Fasi se, aur woh riwayat karte hain Shaikh Ahmad bin Abi al-Abbas se,"
            />
            <InterlinearRow
              ar="عَنِ الشَّيْخِ السَّمْلَالِيِّ عَنِ الشَّيْخِ عَبْدِ الْعَزِيزِ"
              ro="unhon ne Shaikh as-Samlali se, aur woh riwayat karte hain Shaikh Abdul Aziz"
            />
            <InterlinearRow
              ar="التَّبَّاعِ عَنِ الشَّيْخِ الْإِمَامِ الْمُؤَلِّفِ مُحَمَّدِ بْنِ"
              ro="at-Tabba’ se, aur woh riwayat karte hain is kitab ke mu’allif"
            />
            <InterlinearRow
              ar="سُلَيْمَانَ الْجَزُولِيِّ الشَّاذُلِيِّ رَحِمَهُمُ اللهُ تَعَالَى"
              ro="Hazrat Shaikh Imam Muhammad bin Sulayman al-Jazuli ash-Shadhili (Rahimahullah) se, Allah Ta’ala in sab par apni rehmat nazil farmaye."
            />
          </div>
        </PageContainer>

        {/* ================= PAGE 13 (Book Page 12): ASMA' ALLAH AL-HUSNA (1-18) ================= */}
        <PageContainer pageNum="۱۲" headerTitle="أَسْمَاءُ اللهِ الْحُسْنَى" headerRo="Asma' Allah al-Husna">
          <div className="mx-auto text-center border-2 border-double border-amber-800/60 rounded-full py-1.5 px-8 mb-3 bg-amber-50/60 max-w-sm">
            <h2 className="font-arabic text-2xl font-bold text-emerald-900">اَسْمَاءُ اللهِ الْحُسْنَى</h2>
            <p className="text-[10px] font-cinzel font-bold text-amber-900 tracking-wider">
              Asmā’ Allāh al-Ḥusnā (1 to 18)
            </p>
          </div>

          <div className="border-b border-stone-800 pb-2 mb-2 text-center">
            <div className="font-arabic text-xl font-bold text-stone-950 dir-rtl">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيمِ</div>
            <div className="text-[11px] text-stone-600">Allah ke naam se shuru jo be-hadd meherban nihayat reham karne wala hai.</div>
          </div>

          <div className="border-b border-stone-800 pb-2 mb-3 text-center">
            <div className="font-arabic text-lg font-bold text-stone-950 dir-rtl">اَللّٰهُمَّ أَنْتَ الْمَلِكُ الْحَقُّ الَّذِي لَا إِلَهَ إِلَّا أَنْتَ</div>
            <div className="text-[11px] text-stone-700">Ae Allah! Tu badshah hai barhaqq, Tere siwa koi ibadat ke laaiq nahi.</div>
          </div>

          <div className="grid grid-cols-3 border-t border-l border-stone-800">
            {[
              { ar: 'يَا اَللهُ', ro: 'Ae Allah' },
              { ar: 'يَا رَحْمٰنُ', ro: 'Ae bare meherban' },
              { ar: 'يَا رَحِيمُ', ro: 'Ae nihayat reham karne wale' },
              { ar: 'يَا مَلِكُ', ro: 'Ae haqeeqi badshah' },
              { ar: 'يَا قُدُّوسُ', ro: 'Ae bohot paak zaat' },
              { ar: 'يَا سَلَامُ', ro: 'Ae salamati ata karne wale' },
              { ar: 'يَا مُؤْمِنُ', ro: 'Ae aman ata karne wale' },
              { ar: 'يَا مُهَيْمِنُ', ro: 'Ae nigehban' },
              { ar: 'يَا عَزِيزُ', ro: 'Ae sab par ghalib zaat' },
              { ar: 'يَا جَبَّارُ', ro: 'Ae toote dilon ko jorne wale' },
              { ar: 'يَا مُتَكَبِّرُ', ro: 'Ae barai wale' },
              { ar: 'يَا خَالِقُ', ro: 'Ae har cheez ko paida karne wale' },
              { ar: 'يَا بَارِئُ', ro: 'Ae kainat ko banane wale' },
              { ar: 'يَا مُصَوِّرُ', ro: 'Ae soorat banane wale' },
              { ar: 'يَا غَفَّارُ', ro: 'Ae bakhshne wale' },
              { ar: 'يَا قَهَّارُ', ro: 'Ae ghalbe wale' },
              { ar: 'يَا وَهَّابُ', ro: 'Ae ata karne wale' },
              { ar: 'يَا رَزَّاقُ', ro: 'Ae rozi dene wale' },
            ].map((n, i) => (
              <div key={i} className="border-r border-b border-stone-800 p-2 text-center flex flex-col justify-between min-h-[58px]">
                <div className="font-arabic text-base sm:text-lg font-bold text-stone-950 dir-rtl">
                  {n.ar} <span className="text-[10px] text-stone-600 font-normal">جَلَّ جَلَالُهٗ</span>
                </div>
                <div className="text-[10.5px] text-stone-700 leading-tight mt-0.5">{n.ro}</div>
              </div>
            ))}
          </div>
        </PageContainer>

        {/* ================= PAGE 14 (Book Page 13): ASMA' ALLAH AL-HUSNA (19-45) ================= */}
        <PageContainer pageNum="۱۳" headerTitle="أَسْمَاءُ اللهِ الْحُسْنَى" headerRo="Asma' Allah al-Husna">
          <div className="grid grid-cols-3 border-t border-l border-stone-800">
            {[
              { ar: 'يَا فَتَّاحُ', ro: 'Ae na’maton ke darwaze kholne wale' },
              { ar: 'يَا عَلِيمُ', ro: 'Ae sab kuch janne wale' },
              { ar: 'يَا قَابِضُ', ro: 'Ae rokne wale' },
              { ar: 'يَا بَاسِطُ', ro: 'Ae khair ke darwazon ko kholne wale' },
              { ar: 'يَا خَافِضُ', ro: 'Ae past karne wale' },
              { ar: 'يَا رَافِعُ', ro: 'Ae buland farmane wale' },
              { ar: 'يَا مُعِزُّ', ro: 'Ae izzat dene wale' },
              { ar: 'يَا مُذِلُّ', ro: 'Ae zillat dene wale' },
              { ar: 'يَا سَمِيعُ', ro: 'Ae sunne wale' },
              { ar: 'يَا بَصِيرُ', ro: 'Ae dekhne wale' },
              { ar: 'يَا حَكَمُ', ro: 'Ae faisla farmane wale' },
              { ar: 'يَا عَدْلُ', ro: 'Ae insaaf karne wale' },
              { ar: 'يَا لَطِيفُ', ro: 'Ae bare meherban' },
              { ar: 'يَا خَبِيرُ', ro: 'Ae khabar rakhne wale' },
              { ar: 'يَا حَلِيمُ', ro: 'Ae burdbaar' },
              { ar: 'يَا عَظِيمُ', ro: 'Ae azmat wale' },
              { ar: 'يَا غَفُورُ', ro: 'Ae bakhshne wale' },
              { ar: 'يَا شَكُورُ', ro: 'Ae qadardaan' },
              { ar: 'يَا عَلِيُّ', ro: 'Ae buland rutbe wale' },
              { ar: 'يَا كَبِيرُ', ro: 'Ae sab makhlooq se bade' },
              { ar: 'يَا حَفِيظُ', ro: 'Ae hifazat karne wale' },
              { ar: 'يَا مُقِيتُ', ro: 'Ae qudrat ata farmane wale' },
              { ar: 'يَا حَسِيبُ', ro: 'Ae woh zaat jo sab ke liye kafi hai' },
              { ar: 'يَا جَلِيلُ', ro: 'Ae sab se buzurg' },
              { ar: 'يَا كَرِيمُ', ro: 'Ae karam karne wale' },
              { ar: 'يَا رَقِيبُ', ro: 'Ae nigehbani karne wale' },
              { ar: 'يَا مُجِيبُ', ro: 'Ae duaon ko qubool karne wale' },
            ].map((n, i) => (
              <div key={i} className="border-r border-b border-stone-800 p-2 text-center flex flex-col justify-between min-h-[58px]">
                <div className="font-arabic text-base sm:text-lg font-bold text-stone-950 dir-rtl">
                  {n.ar} <span className="text-[10px] text-stone-600 font-normal">جَلَّ جَلَالُهٗ</span>
                </div>
                <div className="text-[10.5px] text-stone-700 leading-tight mt-0.5">{n.ro}</div>
              </div>
            ))}
          </div>
        </PageContainer>

        {/* ================= PAGE 15 (Book Page 14): ASMA' ALLAH AL-HUSNA (46-72) ================= */}
        <PageContainer pageNum="۱۴" headerTitle="أَسْمَاءُ اللهِ الْحُسْنَى" headerRo="Asma' Allah al-Husna">
          <div className="grid grid-cols-3 border-t border-l border-stone-800">
            {[
              { ar: 'يَا وَاسِعُ', ro: 'Ae farakhi ata karne wale' },
              { ar: 'يَا حَكِيمُ', ro: 'Ae hikmat wale' },
              { ar: 'يَا وَدُودُ', ro: 'Ae bohot zyada muhabbat karne wale' },
              { ar: 'يَا مَجِيدُ', ro: 'Ae buzurgi wale' },
              { ar: 'يَا بَاعِثُ', ro: 'Ae rasoolon ko bhejne wale' },
              { ar: 'يَا شَهِيدُ', ro: 'Ae gawah' },
              { ar: 'يَا حَقُّ', ro: 'Ae barhaqq' },
              { ar: 'يَا وَكِيلُ', ro: 'Ae karsaz' },
              { ar: 'يَا قَوِيُّ', ro: 'Ae quwwat wale' },
              { ar: 'يَا مَتِينُ', ro: 'Ae mazboot' },
              { ar: 'يَا وَلِيُّ', ro: 'Ae dost' },
              { ar: 'يَا حَمِيدُ', ro: 'Ae hamd-o-sana ke laaiq' },
              { ar: 'يَا مُحْصِي', ro: 'Ae har cheez ko gherne wale' },
              { ar: 'يَا مُبْدِئُ', ro: 'Ae aaghaz karne wale' },
              { ar: 'يَا مُعِيدُ', ro: 'Ae dobara zindagi ata karne wale' },
              { ar: 'يَا مُحْيِي', ro: 'Ae zinda karne wale' },
              { ar: 'يَا مُمِيتُ', ro: 'Ae maut dene wale' },
              { ar: 'يَا حَيُّ', ro: 'Ae zinda' },
              { ar: 'يَا قَيُّومُ', ro: 'Ae hamesha rehne wale' },
              { ar: 'يَا وَاجِدُ', ro: 'Ae paane wale' },
              { ar: 'يَا مَاجِدُ', ro: 'Ae buzurg zaat' },
              { ar: 'يَا وَاحِدُ', ro: 'Ae akele' },
              { ar: 'يَا أَحَدُ', ro: 'Ae tanha' },
              { ar: 'يَا صَمَدُ', ro: 'Ae be-niyaz' },
              { ar: 'يَا قَادِرُ', ro: 'Ae qudrat rakhne wale' },
              { ar: 'يَا مُقْتَدِرُ', ro: 'Ae taqdeer banane wale' },
              { ar: 'يَا مُقَدِّمُ', ro: 'Ae aage badhane wale' },
            ].map((n, i) => (
              <div key={i} className="border-r border-b border-stone-800 p-2 text-center flex flex-col justify-between min-h-[58px]">
                <div className="font-arabic text-base sm:text-lg font-bold text-stone-950 dir-rtl">
                  {n.ar} <span className="text-[10px] text-stone-600 font-normal">جَلَّ جَلَالُهٗ</span>
                </div>
                <div className="text-[10.5px] text-stone-700 leading-tight mt-0.5">{n.ro}</div>
              </div>
            ))}
          </div>
        </PageContainer>

        {/* ================= PAGE 16 (Book Page 15): ASMA' ALLAH AL-HUSNA (73-99 + CLOSING) ================= */}
        <PageContainer pageNum="۱۵" headerTitle="أَسْمَاءُ اللهِ الْحُسْنَى" headerRo="Asma' Allah al-Husna">
          <div className="grid grid-cols-3 border-t border-l border-stone-800">
            {[
              { ar: 'يَا مُؤَخِّرُ', ro: 'Ae peeche karne wale' },
              { ar: 'يَا أَوَّلُ', ro: 'Ae awwal' },
              { ar: 'يَا آخِرُ', ro: 'Ae aakhir' },
              { ar: 'يَا ظَاهِرُ', ro: 'Ae zahir' },
              { ar: 'يَا بَاطِنُ', ro: 'Ae batin (posheeda)' },
              { ar: 'يَا وَالِي', ro: 'Ae warith' },
              { ar: 'يَا مُتَعَالِ', ro: 'Ae sab se bartar' },
              { ar: 'يَا بَرُّ', ro: 'Ae neekiyon ki madad farmane wale' },
              { ar: 'يَا تَوَّابُ', ro: 'Ae tauba qubool farmane wale' },
              { ar: 'يَا مُنْعِمُ', ro: 'Ae na’matein ata karne wale' },
              { ar: 'يَا مُنْتَقِمُ', ro: 'Ae badla lene wale' },
              { ar: 'يَا عَفُوُّ', ro: 'Ae muaaf farmane wale' },
              { ar: 'يَا رَءُوفُ', ro: 'Ae bohot meherban' },
              { ar: 'يَا مَالِكَ الْمُلْكِ', ro: 'Ae do-jahan ke maalik' },
              { ar: 'يَا ذَا الْجَلَالِ وَالْإِكْرَامِ', ro: 'Ae buzurgi aur ikram wale' },
              { ar: 'يَا رَبُّ', ro: 'Ae Rab' },
              { ar: 'يَا مُقْسِطُ', ro: 'Ae insaaf farmane wale' },
              { ar: 'يَا جَامِعُ', ro: 'Ae sab ko jama’ farmane wale' },
              { ar: 'يَا غَنِيُّ', ro: 'Ae be-niyaz' },
              { ar: 'يَا مُغْنِي', ro: 'Ae be-niyaz farmane wale' },
              { ar: 'يَا مُعْطِي', ro: 'Ae ata farmane wale' },
              { ar: 'يَا مَانِعُ', ro: 'Ae baaz rakhne wale' },
              { ar: 'يَا ضَارُّ', ro: 'Ae nuqsan dene wale' },
              { ar: 'يَا نَافِعُ', ro: 'Ae nafa’ dene wale' },
              { ar: 'يَا نُورُ', ro: 'Ae roshni wale' },
              { ar: 'يَا هَادِي', ro: 'Ae rehnumai farmane wale' },
              { ar: 'يَا بَدِيعُ', ro: 'Ae az-sar-e-nau paida karne wale' },
              { ar: 'يَا بَاقِي', ro: 'Ae hamesha hamesha rehne wale' },
              { ar: 'يَا وَارِثُ', ro: 'Ae maalik' },
              { ar: 'يَا رَشِيدُ', ro: 'Ae saheeh tadbeer karne wale' },
              { ar: 'يَا صَبُورُ', ro: 'Ae bohot zyada tahammul wale' },
              { ar: 'يَا صَادِقُ', ro: 'Ae sachay' },
              { ar: 'يَا سَتَّارُ', ro: 'Ae aibon ko chupanay wale' },
            ].map((n, i) => (
              <div key={i} className="border-r border-b border-stone-800 p-2 text-center flex flex-col justify-between min-h-[58px]">
                <div className="font-arabic text-base sm:text-lg font-bold text-stone-950 dir-rtl">
                  {n.ar} <span className="text-[10px] text-stone-600 font-normal">جَلَّ جَلَالُهٗ</span>
                </div>
                <div className="text-[10.5px] text-stone-700 leading-tight mt-0.5">{n.ro}</div>
              </div>
            ))}
          </div>
        </PageContainer>

        {/* ================= PAGE 17 (Book Page 16): MUNAJAT (PART 1) ================= */}
        <PageContainer pageNum="۱۶" headerTitle="مُنَاجَاة" headerRo="Munajat Qabl Asma-un-Nabi">
          <div className="border-b border-stone-800 pb-2 mb-2 text-center">
            <div className="font-arabic text-xl font-bold text-stone-950 dir-rtl">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيمِ</div>
            <div className="text-[11px] text-stone-600">Allah ke naam se shuru jo be-hadd meherban nihayat reham karne wala hai.</div>
          </div>

          <div className="flex-1 flex flex-col justify-around">
            <InterlinearRow
              ar="إِلٰهِي بِجَاهِ نَبِيِّكَ سَيِّدِنَا مُحَمَّدٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ"
              ro="Ae Allah apne Nabi Kareem ﷺ ke is mansab ke tufail jo hamare sardar Hazrat Muhammad ﷺ ko Teri bargah mein"
            />
            <InterlinearRow
              ar="عِنْدَكَ وَمَكَانَتِهِ لَدَيْكَ وَمَحَبَّتِكَ لَهُ وَمَحَبَّتِهِ لَكَ"
              ro="hasil hai aur Teri is muhabbat ke tufail jo Tujhe un ke sath hai aur is muhabbat ke sadqe jo unhein Tere sath hai,"
            />
            <InterlinearRow
              ar="وَبِالسِّرِّ الَّذِي بَيْنَكَ وَبَيْنَهُ أَسْأَلُكَ أَنْ تُصَلِّيَ وَتُسَلِّمَ"
              ro="aur is raaz-o-niyaz ke waste jo Tere aur un ke darmiyan hain, main Teri bargah mein sawal karta hoon ke Tu un par"
            />
            <InterlinearRow
              ar="عَلَيْهِ وَعَلَى آلِهِ وَصَحْبِهِ وَضَاعِفِ اللَّهُمَّ مَحَبَّتِي فِيهِ"
              ro="un ki aal wa ashab par durood-o-salam bhej. Ae Allah Aap ﷺ ke sath meri muhabbat mein izafa farma aur mujhe"
            />
            <InterlinearRow
              ar="وَعَرِّفْنِي بِحَقِّهِ وَرُتَبِهِ وَوَفِّقْنِي لِاتِّبَاعِهِ وَالْقِيَامِ بِأَدَبِهِ"
              ro="Aap ﷺ ke huqooq aur maratib ki ma'rifat ata farma aur mujhe Aap ﷺ ki itteba', Aap ki bargah ke adaab"
            />
            <InterlinearRow
              ar="وَسُنَّتِهِ وَاجْمَعْنِي عَلَيْهِ وَمَتِّعْنِي بِرُؤْيَتِهِ وَأَسْعِدْنِي"
              ro="aur Aap ﷺ ki sunnat par amal ki taufeeq ata farma aur mujhe Aap ki bargah mein haziri aur Aap ﷺ ke deedar"
            />
            <InterlinearRow
              ar="بِمُكَالَمَتِهِ وَارْفَعْ عَنِّي الْعَوَائِقَ وَالْعَلَائِقَ وَالْوَسَائِطَ وَالْحِجَابَ"
              ro="ke sharaf se musharraf farma aur mujhe Aap ﷺ se ham-kalam hone ki sa'adat naseeb farma aur mujh se tamaam rukawaton,"
            />
            <InterlinearRow
              ar="وَشَرِّفْ سَمْعِي مَعَهُ بِلَذِيذِ الْخِطَابِ وَهَيِّئْنِي لِلتَّلَقِّي مِنْهُ"
              ro="ta'alluqat, wasiton aur hijabaat ko door farma de aur mere kaanon ko Aap ke sath lazeez-o-dilkash khitab sunwa de."
            />
          </div>
        </PageContainer>

        {/* ================= PAGE 18 (Book Page 17): MUNAJAT (PART 2) ================= */}
        <PageContainer pageNum="۱۷" headerTitle="مُنَاجَاة" headerRo="Munajat Qabl Asma-un-Nabi">
          <div className="flex-1 flex flex-col justify-around">
            <InterlinearRow
              ar="وَأَهِّلْنِي لِخِدْمَتِهِ وَاجْعَلْ صَلَاتِي عَلَيْهِ نُورًا نَيِّرًا كَامِلًا"
              ro="Aur mujh mein Aap se mulaqat ki isti'dad paida farma de aur mujhe Aap ki khidmat guzari ka ahl bana de aur Aap ki bargah"
            />
            <InterlinearRow
              ar="مُكَمَّلًا طَاهِرًا مُطَهَّرًا مَاحِيًا كُلَّ ظُلْمٍ وَظُلْمَةٍ وَشَكٍّ"
              ro="mein pesh kiye jaane wale mere durood shareef ko chamakta damakta, kamil-o-mukammal, tahir-o-mutahhar bana de jo har zulm, zulmat,"
            />
            <InterlinearRow
              ar="وَشِرْكٍ وَكُفْرٍ وَزُورٍ وَوِزْرٍ وَاجْعَلْهَا سَبَبًا لِلتَّمْحِيضِ وَمَرْقًى"
              ro="shak-o-shirk, jhoot, gunah aur kufr ko mita de aur mere is durood shareef ko mere liye khuloos-o-taraqqi ka sabab bana de,"
            />
            <InterlinearRow
              ar="لِأَنَالَ بِهَا أَعْلَى مَقَامِ الْإِخْلَاصِ وَالتَّخْصِيصِ حَتَّى لَا يَبْقَى"
              ro="taakeh main is ke zariye ikhlas-o-takhsees ke aala maqam tak rasaai hasil karoon yahan tak keh mujh mein Tere ghair ki"
            />
            <InterlinearRow
              ar="فِيَّ رَبَّانِيَّةٌ لِغَيْرِكَ وَحَتَّى أَصْلُحَ لِحَضْرَتِكَ وَأَكُونَ مِنْ"
              ro="ibadat ki salahiyyat baqi na rahe aur yahan tak ke main Teri bargah mein haziri ke laaiq ho jaon aur Tere"
            />
            <InterlinearRow
              ar="أَهْلِ خُصُوصِيَّتِكَ مُسْتَمْسِكًا بِأَدَبِهِ وَسُنَّتِهِ صَلَّى اللهُ عَلَيْهِ"
              ro="makhsoos bandon mein shamil ho jaon, adab aur sunnat ke taqazon ko malhooz rakhte hue un se chimat aur lipat jaon"
            />
            <InterlinearRow
              ar="وَسَلَّمَ مُسْتَمِدًّا مِنْ حَضْرَتِهِ الْعَالِيَةِ فِي كُلِّ وَقْتٍ وَحِينٍ"
              ro="un par Allah ki taraf se durood-o-salam ho aur main un ki bargah ki barkat se har waqt aur har zamane mein Tujh se madad talab karta rahoon."
            />
          </div>

          <div className="mt-3 pt-2 border-t-2 border-stone-800 text-center space-y-1.5">
            <div className="font-arabic text-xl font-bold text-stone-950 dir-rtl">
              يَا اَللهُ يَا نُورُ يَا حَقُّ يَا مُبِينُ يَا اَللهُ يَا نُورُ يَا حَقُّ يَا مُبِينُ
            </div>
            <div className="text-xs text-stone-700">
              Ae Allah! Ae Noor! Ae Haq! Ae Mubeen! Ae Allah! Ae Noor! Ae Haq! Ae Mubeen!
            </div>
            <div className="font-arabic text-xl font-bold text-stone-950 dir-rtl">
              يَا اَللهُ يَا نُورُ يَا حَقُّ يَا مُبِينُ
            </div>
            <div className="text-xs text-stone-700">
              Ae Allah! Ae Noor! Ae Haq! Ae Mubeen!
            </div>
          </div>
        </PageContainer>

        {/* ================= PAGE 19 (Book Page 18): ASMA' AN-NABI ﷺ (OPENING & NAMES 1-10) ================= */}
        <PageContainer pageNum="۱۸" headerTitle="أَسْمَاءُ النَّبِيِّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ" headerRo="Asma' an-Nabi ﷺ">
          <div className="mx-auto text-center border-2 border-double border-amber-800/60 rounded-full py-1.5 px-8 mb-3 bg-amber-50/60 max-w-md">
            <h2 className="font-arabic text-2xl font-bold text-emerald-900">اَسْمَاءُ النَّبِيِّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ</h2>
            <p className="text-[10px] font-cinzel font-bold text-amber-900 tracking-wider">
              Asmā’ an-Nabī ﷺ (The 201 Blessed Prophetic Names)
            </p>
          </div>

          <div className="border-b border-stone-800 pb-2 mb-2 text-center">
            <div className="font-arabic text-lg font-bold text-stone-950 dir-rtl leading-relaxed">
              قَالَ اللهُ عَزَّ وَجَلَّ: ﴿إِنَّ اللهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ
            </div>
            <div className="text-xs text-stone-700">
              Allah Ta’ala farmate hain ke: Be-shak Allah aur Us ke farishte nabi (Sallallahu Alaihi Wa Sallam) par durood bhejte hain,
            </div>
            <div className="font-arabic text-lg font-bold text-stone-950 dir-rtl mt-1">
              يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا﴾
            </div>
            <div className="text-xs text-stone-700">
              to ae iman walo tum bhi nabi (Sallallahu Alaihi Wa Sallam) par durood-o-salam bhejo.
            </div>
          </div>

          <div className="border-b border-stone-800 pb-2 mb-2 text-center">
            <div className="font-arabic text-lg font-bold text-stone-950 dir-rtl">
              لَبَّيْكَ اللّٰهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى مَنِ اسْمُهُ سَيِّدُنَا
            </div>
            <div className="text-xs text-stone-700">
              Ae Allah main hazir hoon, ae Allah salat-o-salam aur barkatein nazil farma us zaat par jin ka naam Sayyiduna hai:
            </div>
          </div>

          <div className="space-y-1">
            {[
              { ar: 'مُحَمَّدٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'Hamare Aaqa Sallallahu Alaihi Wa Sallam jo Allah ki khoob tareef karne wale hain,' },
              { ar: 'سَيِّدُنَا أَحْمَدُ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa Sallallahu Alaihi Wa Sallam jo Allah ki tareef karne wale hain,' },
              { ar: 'سَيِّدُنَا حَامِدٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa Sallallahu Alaihi Wa Sallam jo tareef ke laaiq hain,' },
              { ar: 'سَيِّدُنَا مَحْمُودٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa Sallallahu Alaihi Wa Sallam jo (dozakh se) bartaraf karne wale hain,' },
              { ar: 'سَيِّدُنَا أَحِيدٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa Sallallahu Alaihi Wa Sallam jo yakta-e-zamana hain,' },
              { ar: 'سَيِّدُنَا وَحِيدٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa Sallallahu Alaihi Wa Sallam jo kufr ko mitane wale hain,' },
              { ar: 'سَيِّدُنَا مَاحٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa Sallallahu Alaihi Wa Sallam jo mahshar mein laane wale hain,' },
              { ar: 'سَيِّدُنَا حَاشِرٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa jo sab nabiyon ke baad aane wale hain Sallallahu Alaihi Wa Sallam,' },
              { ar: 'سَيِّدُنَا عَاقِبٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa Taha Sallallahu Alaihi Wa Sallam,' },
              { ar: 'سَيِّدُنَا طٰهٰ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa Taha Sallallahu Alaihi Wa Sallam.' },
            ].map((item, idx) => (
              <div key={idx} className="border-b border-stone-300 pb-1 text-center">
                <span className="font-arabic text-base font-bold text-stone-950 dir-rtl">{item.ar}</span>
                <span className="text-[11px] text-stone-700 block">{item.ro}</span>
              </div>
            ))}
          </div>
        </PageContainer>

        {/* ================= PAGE 20 (Book Page 19): ASMA' AN-NABI ﷺ (NAMES 11-30) ================= */}
        <PageContainer pageNum="۱۹" headerTitle="أَسْمَاءُ النَّبِيِّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ" headerRo="Asma' an-Nabi ﷺ">
          <div className="space-y-1.5 pt-1">
            {[
              { ar: 'سَيِّدُنَا يٰسٓ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'Hamare Aaqa Yaseen Sallallahu Alaihi Wa Sallam,' },
              { ar: 'سَيِّدُنَا طَاهِرٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa Sallallahu Alaihi Wa Sallam jo pakiza hain,' },
              { ar: 'سَيِّدُنَا مُطَهَّرٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa Sallallahu Alaihi Wa Sallam jo mutahhar hain,' },
              { ar: 'سَيِّدُنَا طَيِّبٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa Sallallahu Alaihi Wa Sallam jo tayyib hain,' },
              { ar: 'سَيِّدُنَا سَيِّدٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa Sallallahu Alaihi Wa Sallam jo sardar hain,' },
              { ar: 'سَيِّدُنَا رَسُولٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa Sallallahu Alaihi Wa Sallam jo rasool hain,' },
              { ar: 'سَيِّدُنَا نَبِيٌّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa Sallallahu Alaihi Wa Sallam jo nabi hain,' },
              { ar: 'سَيِّدُنَا رَسُولُ الرَّحْمَةِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa Sallallahu Alaihi Wa Sallam jo rasool-e-rehmat hain,' },
              { ar: 'سَيِّدُنَا جَامِعٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa Sallallahu Alaihi Wa Sallam jo jami’ hain,' },
              { ar: 'سَيِّدُنَا قَيِّمٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa Sallallahu Alaihi Wa Sallam jo qaim hain,' },
              { ar: 'سَيِّدُنَا مُقْتَفٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa Sallallahu Alaihi Wa Sallam jo khatam-ur-rusul hain,' },
              { ar: 'سَيِّدُنَا مُقَفًّى صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa Sallallahu Alaihi Wa Sallam jo sab ambiya se aakhir mein aane wale hain,' },
              { ar: 'سَيِّدُنَا رَسُولُ الْمَلَاحِمِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa Sallallahu Alaihi Wa Sallam jo ma’rkon wale hain,' },
              { ar: 'سَيِّدُنَا رَسُولُ الرَّاحَةِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa Sallallahu Alaihi Wa Sallam jo rasool-e-rahat hain,' },
              { ar: 'سَيِّدُنَا كَامِلٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa Sallallahu Alaihi Wa Sallam jo sahib-e-kamal hain,' },
              { ar: 'سَيِّدُنَا إِكْلِيلٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa Sallallahu Alaihi Wa Sallam jo ikleel hain,' },
              { ar: 'سَيِّدُنَا مُدَّثِّرٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa Sallallahu Alaihi Wa Sallam jo muddathir hain,' },
              { ar: 'سَيِّدُنَا مُزَّمِّلٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa Sallallahu Alaihi Wa Sallam jo muzammil hain,' },
              { ar: 'سَيِّدُنَا عَبْدُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa Sallallahu Alaihi Wa Sallam jo Allah ke bande hain,' },
              { ar: 'سَيِّدُنَا حَبِيبُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa Sallallahu Alaihi Wa Sallam jo Allah ke habeeb hain,' },
              { ar: 'سَيِّدُنَا صَفِيُّ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa Sallallahu Alaihi Wa Sallam jo Allah ke bargazeeda hain.' },
            ].map((item, idx) => (
              <div key={idx} className="border-b border-stone-300 pb-1 text-center">
                <span className="font-arabic text-base font-bold text-stone-950 dir-rtl">{item.ar}</span>
                <span className="text-[11px] text-stone-700 block">{item.ro}</span>
              </div>
            ))}
          </div>
        </PageContainer>

      </main>
    </div>
  );
}

// Reusable Page Frame Component
function PageContainer({ children, pageNum, headerTitle, headerRo }) {
  return (
    <article className="w-full max-w-2xl min-h-[860px] bg-[#fffdfa] shadow-2xl rounded-sm p-4 sm:p-6 flex flex-col justify-between border-2 border-stone-800">
      <div className="border border-stone-800 p-1 flex-1 flex flex-col justify-between">
        <div className="border border-stone-800 p-4 sm:p-6 flex-1 flex flex-col justify-between">
          <header className="flex justify-between items-center border-b border-stone-400 pb-2 mb-4 text-xs font-semibold text-stone-700">
            <span className="font-arabic text-sm text-stone-900 dir-rtl font-bold">{headerTitle || 'دَلَائِلُ الْخَيْرَاتِ'}</span>
            <span className="font-cinzel text-sm text-stone-900 font-bold">{pageNum}</span>
            <span className="font-arabic text-base text-stone-900 dir-rtl">دَلَائِلُ الْخَيْرَاتِ</span>
          </header>
          <div className="flex-1 flex flex-col justify-start">{children}</div>
          <footer className="flex justify-between items-center border-t border-stone-400 pt-2 mt-4 text-[11px] text-stone-600">
            <span>Dala'il al-Khayrat</span>
            <span className="font-cinzel text-xs font-bold text-stone-800">{headerRo || `Safah ${pageNum}`}</span>
            <span>Al-Meezan Publishers</span>
          </footer>
        </div>
      </div>
    </article>
  );
}

