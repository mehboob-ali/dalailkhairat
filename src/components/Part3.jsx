import React from 'react';

export default function Part3() {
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
        
        {/* ================= PAGE 21 (Book Page 20): ASMA' AN-NABI ﷺ ================= */}
        <PageContainer pageNum="۲۰" headerTitle="أَسْمَاءُ النَّبِيِّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ" headerRo="Asma' an-Nabi ﷺ">
          <div className="space-y-1 pt-1">
            {[
              { ar: 'نَجِيُّ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'Allah ke hum-raaz hain,' },
              { ar: 'سَيِّدُنَا كَلِيمُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo Allah se baatein karne wale hain,' },
              { ar: 'سَيِّدُنَا خَاتَمُ الْأَنْبِيَاءِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo aakhri nabi hain,' },
              { ar: 'سَيِّدُنَا خَاتَمُ الرُّسُلِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo aakhri rasool hain,' },
              { ar: 'سَيِّدُنَا مُحْيٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo deen ko zinda karne wale hain,' },
              { ar: 'سَيِّدُنَا مُنْجٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo najaat dahinda hain,' },
              { ar: 'سَيِّدُنَا مُذَكِّرٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo naseehat karne wale hain,' },
              { ar: 'سَيِّدُنَا نَاصِرٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo madadgar hain,' },
              { ar: 'سَيِّدُنَا مَنْصُورٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo madad yafta hain,' },
              { ar: 'سَيِّدُنَا نَبِيُّ الرَّحْمَةِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo rehmat wale nabi hain,' },
              { ar: 'سَيِّدُنَا نَبِيُّ التَّوْبَةِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo tauba ke darwaze kholne wale nabi hain,' },
              { ar: 'سَيِّدُنَا حَرِيصٌ عَلَيْكُمْ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo tumhari behbood ke harees hain,' },
              { ar: 'سَيِّدُنَا مَعْلُومٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo jaane pehchane hain,' },
              { ar: 'سَيِّدُنَا شَهِيرٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo mashhoor hain,' },
              { ar: 'سَيِّدُنَا شَاهِدٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo gawahi dene wale hain,' },
              { ar: 'سَيِّدُنَا شَهِيدٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo gawah hain,' },
              { ar: 'سَيِّدُنَا مَشْهُودٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jin ki gawahi di gayi,' },
              { ar: 'سَيِّدُنَا بَشِيرٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo khush-khabri sunane wale hain,' },
              { ar: 'سَيِّدُنَا مُبَشِّرٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo basharat dene wale hain,' },
              { ar: 'سَيِّدُنَا نَذِيرٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo darane wale hain,' },
              { ar: 'سَيِّدُنَا مُنْذِرٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo darane wale hain.' },
            ].map((item, idx) => (
              <div key={idx} className="border-b border-stone-300 pb-1 text-center">
                <span className="font-arabic text-base font-bold text-stone-950 dir-rtl">{item.ar}</span>
                <span className="text-[11px] text-stone-700 block">{item.ro}</span>
              </div>
            ))}
          </div>
        </PageContainer>

        {/* ================= PAGE 22 (Book Page 21): ASMA' AN-NABI ﷺ ================= */}
        <PageContainer pageNum="۲۱" headerTitle="أَسْمَاءُ النَّبِيِّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ" headerRo="Asma' an-Nabi ﷺ">
          <div className="space-y-1 pt-1">
            {[
              { ar: 'سَيِّدُنَا نُورٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'Hamare Aaqa ﷺ jo noor hain,' },
              { ar: 'سَيِّدُنَا سِرَاجٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo chiragh hain,' },
              { ar: 'سَيِّدُنَا مِصْبَاحٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo roshan chiragh hain,' },
              { ar: 'سَيِّدُنَا هُدًى صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo sar-ta-pa hidayat hain,' },
              { ar: 'سَيِّدُنَا مَهْدِيٌّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo hidayat yafta hain,' },
              { ar: 'سَيِّدُنَا مُنِيرٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo munawwar karne wale hain,' },
              { ar: 'سَيِّدُنَا دَاعٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo (Allah ki taraf) bulane wale hain,' },
              { ar: 'سَيِّدُنَا مَدْعُوٌّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo bulaye hue hain,' },
              { ar: 'سَيِّدُنَا مُجِيبٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo darkhwast manzoor karne wale hain,' },
              { ar: 'سَيِّدُنَا مُجَابٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo maqbool-e-Khuda hain,' },
              { ar: 'سَيِّدُنَا حَفِيٌّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo inayat farmane wale hain,' },
              { ar: 'سَيِّدُنَا عَفُوٌّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo muaaf farmane wale hain,' },
              { ar: 'سَيِّدُنَا وَلِيٌّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo dost hain,' },
              { ar: 'سَيِّدُنَا حَقٌّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo barhaqq hain,' },
              { ar: 'سَيِّدُنَا قَوِيٌّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo quwwat wale hain,' },
              { ar: 'سَيِّدُنَا أَمِينٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo amanatdar hain,' },
              { ar: 'سَيِّدُنَا مَأْمُونٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo parwana-e-aman wale hain,' },
              { ar: 'سَيِّدُنَا كَرِيمٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo kareem hain,' },
              { ar: 'سَيِّدُنَا مُكَرَّمٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo muhtaram hain,' },
              { ar: 'سَيِّدُنَا مَكِينٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo zi-rutba hain,' },
              { ar: 'سَيِّدُنَا مَتِينٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo matanat wale hain,' },
              { ar: 'سَيِّدُنَا مُبِينٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo wazeh hain,' },
              { ar: 'سَيِّدُنَا مُؤَمَّلٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo raza-e-Maula ke mutamanni hain,' },
              { ar: 'سَيِّدُنَا وَصُولٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo Allah se milne wale hain.' },
            ].map((item, idx) => (
              <div key={idx} className="border-b border-stone-300 pb-1 text-center">
                <span className="font-arabic text-base font-bold text-stone-950 dir-rtl">{item.ar}</span>
                <span className="text-[11px] text-stone-700 block">{item.ro}</span>
              </div>
            ))}
          </div>
        </PageContainer>

        {/* ================= PAGE 23 (Book Page 22): ASMA' AN-NABI ﷺ ================= */}
        <PageContainer pageNum="۲۲" headerTitle="أَسْمَاءُ النَّبِيِّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ" headerRo="Asma' an-Nabi ﷺ">
          <div className="space-y-1 pt-1">
            {[
              { ar: 'ذُو قُوَّةٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'Jo taqat wale hain,' },
              { ar: 'سَيِّدُنَا ذُو حُرْمَةٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo hurmat mein hain,' },
              { ar: 'سَيِّدُنَا ذُو مَكَانَةٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo sahib-e-manzilat hain,' },
              { ar: 'سَيِّدُنَا ذُو عِزٍّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo izzat wale hain,' },
              { ar: 'سَيِّدُنَا ذُو فَضْلٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo fazeelat wale hain,' },
              { ar: 'سَيِّدُنَا مُطَاعٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jin ki ita’at ki jaati hai,' },
              { ar: 'سَيِّدُنَا مُطِيعٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo Allah ke farmanbardar hain,' },
              { ar: 'سَيِّدُنَا قَدَمُ صِدْقٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo sadaqat ke imam hain,' },
              { ar: 'سَيِّدُنَا رَحْمَةٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo rehmat hain,' },
              { ar: 'سَيِّدُنَا بُشْرَى صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo khush-khabri hain,' },
              { ar: 'سَيِّدُنَا غَوْثٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo faryad-ras hain,' },
              { ar: 'سَيِّدُنَا غَيْثٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo rehmat ki barish hain,' },
              { ar: 'سَيِّدُنَا غِيَاثٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo faryad-rasi karne wale hain,' },
              { ar: 'سَيِّدُنَا نِعْمَةُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo Allah ki na’mat hain,' },
              { ar: 'سَيِّدُنَا هَدِيَّةُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo Allah ka tohfa hain,' },
              { ar: 'سَيِّدُنَا عُرْوَةٌ وُثْقَى صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo mazboot sahara hain,' },
              { ar: 'سَيِّدُنَا صِرَاطُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo Allah ki bargah tak rasai ka raasta hain,' },
              { ar: 'سَيِّدُنَا صِرَاطٌ مُسْتَقِيمٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo raah-e-mustaqeem hain,' },
              { ar: 'سَيِّدُنَا ذِكْرُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo yaad-e-Khuda hain,' },
              { ar: 'سَيِّدُنَا سَيْفُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo shamsheer-e-Khuda hain,' },
              { ar: 'سَيِّدُنَا حِزْبُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo lashkar-e-Ilahi hain.' },
            ].map((item, idx) => (
              <div key={idx} className="border-b border-stone-300 pb-1 text-center">
                <span className="font-arabic text-base font-bold text-stone-950 dir-rtl">{item.ar}</span>
                <span className="text-[11px] text-stone-700 block">{item.ro}</span>
              </div>
            ))}
          </div>
        </PageContainer>

        {/* ================= PAGE 24 (Book Page 23): ASMA' AN-NABI ﷺ ================= */}
        <PageContainer pageNum="۲۳" headerTitle="أَسْمَاءُ النَّبِيِّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ" headerRo="Asma' an-Nabi ﷺ">
          <div className="space-y-1 pt-1">
            {[
              { ar: 'اَلنَّجْمُ الثَّاقِبُ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'Chamakta sitara hain,' },
              { ar: 'سَيِّدُنَا مُصْطَفَى صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo bargazeeda hain,' },
              { ar: 'سَيِّدُنَا مُجْتَبَى صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo muntakhab hain,' },
              { ar: 'سَيِّدُنَا مُنْتَقَى صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo chunay hue hain,' },
              { ar: 'سَيِّدُنَا أُمِّيٌّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo ummi hain,' },
              { ar: 'سَيِّدُنَا مُخْتَارٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo pasandeeda hain,' },
              { ar: 'سَيِّدُنَا أَجِيرٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo mustahiq-e-ajar hain,' },
              { ar: 'سَيِّدُنَا جَبَّارٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo talafi farmane wale hain,' },
              { ar: 'سَيِّدُنَا أَبُو الْقَاسِمِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa Abu al-Qasim ﷺ,' },
              { ar: 'سَيِّدُنَا أَبُو الطَّاهِرِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa Abu at-Tahir ﷺ,' },
              { ar: 'سَيِّدُنَا أَبُو الطَّيِّبِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa Abu at-Tayyib ﷺ,' },
              { ar: 'سَيِّدُنَا أَبُو إِبْرَاهِيمَ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa Abu Ibrahim ﷺ,' },
              { ar: 'سَيِّدُنَا مُشَفَّعٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jin ki shafa’at qubool ki jaye gi,' },
              { ar: 'سَيِّدُنَا شَفِيعٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo shafa’at karne wale hain,' },
              { ar: 'سَيِّدُنَا صَالِحٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo naik hain,' },
              { ar: 'سَيِّدُنَا مُصْلِحٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo islaah karne wale hain,' },
              { ar: 'سَيِّدُنَا مُهَيْمِنٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo muhafiz hain,' },
              { ar: 'سَيِّدُنَا صَادِقٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo sache hain,' },
              { ar: 'سَيِّدُنَا مُصَدِّقٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo tasdeeq karne wale hain,' },
              { ar: 'سَيِّدُنَا صِدْقٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo mujassam sach hain,' },
              { ar: 'سَيِّدُنَا سَيِّدُ الْمُرْسَلِينَ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo tamaam ambiya ke sardar hain.' },
            ].map((item, idx) => (
              <div key={idx} className="border-b border-stone-300 pb-1 text-center">
                <span className="font-arabic text-base font-bold text-stone-950 dir-rtl">{item.ar}</span>
                <span className="text-[11px] text-stone-700 block">{item.ro}</span>
              </div>
            ))}
          </div>
        </PageContainer>

        {/* ================= PAGE 25 (Book Page 24): ASMA' AN-NABI ﷺ ================= */}
        <PageContainer pageNum="۲۴" headerTitle="أَسْمَاءُ النَّبِيِّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ" headerRo="Asma' an-Nabi ﷺ">
          <div className="space-y-1 pt-1">
            {[
              { ar: 'سَيِّدُنَا إِمَامُ الْمُتَّقِينَ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'Hamare Aaqa ﷺ jo muttaqeen ke imam hain,' },
              { ar: 'سَيِّدُنَا قَائِدُ الْغُرِّ الْمُحَجَّلِينَ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo wuzu ke aaza chamakne walon ke qaid hain,' },
              { ar: 'سَيِّدُنَا خَلِيلُ الرَّحْمٰنِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo Rahman ke khaleel hain,' },
              { ar: 'سَيِّدُنَا بَرٌّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo khush-muamla hain,' },
              { ar: 'سَيِّدُنَا مَبَرٌّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo sab par faaiq hain,' },
              { ar: 'سَيِّدُنَا وَجِيهٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo ba-wajahat hain,' },
              { ar: 'سَيِّدُنَا نَصِيحٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo khair talab karne wale hain,' },
              { ar: 'سَيِّدُنَا نَاصِحٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo khair-khwah hain,' },
              { ar: 'سَيِّدُنَا وَكِيلٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo mu’tamad hain,' },
              { ar: 'سَيِّدُنَا مُتَوَكِّلٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo tawakkul wale hain,' },
              { ar: 'سَيِّدُنَا كَفِيلٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo zaamin hain,' },
              { ar: 'سَيِّدُنَا شَفِيقٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo meherban hain,' },
              { ar: 'سَيِّدُنَا مُقِيمُ السُّنَّةِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo sunnat ke qaim karne wale hain,' },
              { ar: 'سَيِّدُنَا مُقَدَّسٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo muqaddas hain,' },
              { ar: 'سَيِّدُنَا رُوحُ الْقُدُسِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo quddus ki jaan hain,' },
              { ar: 'سَيِّدُنَا رُوحُ الْحَقِّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo rooh-ul-haqq hain,' },
              { ar: 'سَيِّدُنَا رُوحُ الْقِسْطِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo insaaf ki rooh hain,' },
              { ar: 'سَيِّدُنَا كَافٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo kafi hain,' },
              { ar: 'سَيِّدُنَا مُكْتَفٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo kifayat karne wale hain,' },
              { ar: 'سَيِّدُنَا بَالِغٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo kamalaat ke aala maqam par pahunchne wale hain.' },
            ].map((item, idx) => (
              <div key={idx} className="border-b border-stone-300 pb-1 text-center">
                <span className="font-arabic text-base font-bold text-stone-950 dir-rtl">{item.ar}</span>
                <span className="text-[11px] text-stone-700 block">{item.ro}</span>
              </div>
            ))}
          </div>
        </PageContainer>

        {/* ================= PAGE 26 (Book Page 25): ASMA' AN-NABI ﷺ ================= */}
        <PageContainer pageNum="۲۵" headerTitle="أَسْمَاءُ النَّبِيِّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ" headerRo="Asma' an-Nabi ﷺ">
          <div className="space-y-1 pt-1">
            {[
              { ar: 'سَيِّدُنَا مُبَلِّغٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'Hamare Aaqa ﷺ jo tableegh karne wale hain,' },
              { ar: 'سَيِّدُنَا شَافٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo shifa-bakhsh hain,' },
              { ar: 'سَيِّدُنَا وَاصِلٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo Allah ki bargah mein rasaai hasil karne wale hain,' },
              { ar: 'سَيِّدُنَا مَوْصُولٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo pahunche hue hain,' },
              { ar: 'سَيِّدُنَا سَابِقٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo sab se awwal hain,' },
              { ar: 'سَيِّدُنَا سَائِقٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo aage badhane wale hain,' },
              { ar: 'سَيِّدُنَا هَادٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo rehbar hain,' },
              { ar: 'سَيِّدُنَا مَهْدِيٌّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo tohfa dene wale hain,' },
              { ar: 'سَيِّدُنَا مُقَدَّمٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo sab se aage hain,' },
              { ar: 'سَيِّدُنَا عَزِيزٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo azeez hain,' },
              { ar: 'سَيِّدُنَا فَاضِلٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo sahib-e-fazl hain,' },
              { ar: 'سَيِّدُنَا مُفَضَّلٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo fazeelat wale hain,' },
              { ar: 'سَيِّدُنَا فَاتِحٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo fatih hain,' },
              { ar: 'سَيِّدُنَا مِفْتَاحٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo fatoohat ki chaabi hain,' },
              { ar: 'سَيِّدُنَا مِفْتَاحُ الرَّحْمَةِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo rehmat ki kunji hain,' },
              { ar: 'سَيِّدُنَا مِفْتَاحُ الْجَنَّةِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo jannat ki chaabi hain,' },
              { ar: 'سَيِّدُنَا عَلَمُ الْإِيمَانِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo iman ke naqsh-o-nigar hain,' },
              { ar: 'سَيِّدُنَا عَلَمُ الْيَقِينِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo yaqeen ki alamat hain,' },
              { ar: 'سَيِّدُنَا دَلِيلُ الْخَيْرَاتِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo khoobiyon ke rahnuma hain,' },
              { ar: 'سَيِّدُنَا مُصَحِّحُ الْحَسَنَاتِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo naikiyon ke durust karne wale hain,' },
              { ar: 'سَيِّدُنَا مُقِيلُ الْعَثَرَاتِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo laghzishon se qata’-e-nazar karne wale hain.' },
            ].map((item, idx) => (
              <div key={idx} className="border-b border-stone-300 pb-1 text-center">
                <span className="font-arabic text-base font-bold text-stone-950 dir-rtl">{item.ar}</span>
                <span className="text-[11px] text-stone-700 block">{item.ro}</span>
              </div>
            ))}
          </div>
        </PageContainer>

        {/* ================= PAGE 27 (Book Page 26): ASMA' AN-NABI ﷺ ================= */}
        <PageContainer pageNum="۲۶" headerTitle="أَسْمَاءُ النَّبِيِّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ" headerRo="Asma' an-Nabi ﷺ">
          <div className="space-y-1 pt-1">
            {[
              { ar: 'سَيِّدُنَا صَفُوحٌ عَنِ الزَّلَّاتِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'Hamare Aaqa ﷺ jo laghzishon se darguzar karne wale hain,' },
              { ar: 'سَيِّدُنَا صَاحِبُ الشَّفَاعَةِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo sahib-e-shafa’at hain,' },
              { ar: 'سَيِّدُنَا صَاحِبُ الْمَقَامِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo Maqam-e-Mahmood wale hain,' },
              { ar: 'سَيِّدُنَا صَاحِبُ الْقَدَمِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo peshwayi farmane wale hain,' },
              { ar: 'سَيِّدُنَا مَخْصُوصٌ بِالْعِزِّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo izzat ke sath makhsoos hain,' },
              { ar: 'سَيِّدُنَا مَخْصُوصٌ بِالْمَجْدِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo ehtiram ke sath makhsoos hain,' },
              { ar: 'سَيِّدُنَا مَخْصُوصٌ بِالشَّرَفِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo sharaf ke sath makhsoos hain,' },
              { ar: 'سَيِّدُنَا صَاحِبُ الْوَسِيلَةِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo waseela wale hain,' },
              { ar: 'سَيِّدُنَا صَاحِبُ السَّيْفِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo talwar wale hain,' },
              { ar: 'سَيِّدُنَا صَاحِبُ الْفَضِيلَةِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo fazeelat wale hain,' },
              { ar: 'سَيِّدُنَا صَاحِبُ الْإِزَارِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo tehband istemal farmane wale hain,' },
              { ar: 'سَيِّدُنَا صَاحِبُ الْحُجَّةِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo mustahkam daleel wale hain,' },
              { ar: 'سَيِّدُنَا صَاحِبُ السُّلْطَانِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo tasallut wale hain,' },
              { ar: 'سَيِّدُنَا صَاحِبُ الرِّدَاءِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo chadar wale hain,' },
              { ar: 'سَيِّدُنَا صَاحِبُ الدَّرَجَةِ الرَّفِيعَةِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo oonche martabe wale hain.' },
            ].map((item, idx) => (
              <div key={idx} className="border-b border-stone-300 pb-1 text-center">
                <span className="font-arabic text-base font-bold text-stone-950 dir-rtl">{item.ar}</span>
                <span className="text-[11px] text-stone-700 block">{item.ro}</span>
              </div>
            ))}
          </div>
        </PageContainer>

        {/* ================= PAGE 28 (Book Page 27): ASMA' AN-NABI ﷺ ================= */}
        <PageContainer pageNum="۲۷" headerTitle="أَسْمَاءُ النَّبِيِّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ" headerRo="Asma' an-Nabi ﷺ">
          <div className="space-y-1 pt-1">
            {[
              { ar: 'سَيِّدُنَا صَاحِبُ التَّاجِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'Hamare Aaqa ﷺ jo taaj wale hain,' },
              { ar: 'سَيِّدُنَا صَاحِبُ الْمِغْفَرِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo aahani khood wale hain,' },
              { ar: 'سَيِّدُنَا صَاحِبُ اللِّوَاءِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo aalam-bardar hain,' },
              { ar: 'سَيِّدُنَا صَاحِبُ الْمِعْرَاجِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo sahib-e-me’raj hain,' },
              { ar: 'سَيِّدُنَا صَاحِبُ الْقَضِيبِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo sahib-e-asaa hain,' },
              { ar: 'سَيِّدُنَا صَاحِبُ الْبُرَاقِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo buraq wale hain,' },
              { ar: 'سَيِّدُنَا صَاحِبُ الْخَاتَمِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo mohr-e-nubuwwat wale hain,' },
              { ar: 'سَيِّدُنَا صَاحِبُ الْعَلَامَةِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo nishani wale hain,' },
              { ar: 'سَيِّدُنَا صَاحِبُ الْبُرْهَانِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo saboot rakhne wale hain,' },
              { ar: 'سَيِّدُنَا صَاحِبُ الْبَيَانِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo husn-e-taqreer wale hain,' },
              { ar: 'سَيِّدُنَا فَصِيحُ اللِّسَانِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo faseeh-ul-lisaan hain,' },
              { ar: 'سَيِّدُنَا مُطَهَّرُ الْجَنَانِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo paak dil wale hain,' },
              { ar: 'سَيِّدُنَا رَءُوفٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo narm dil hain,' },
              { ar: 'سَيِّدُنَا رَحِيمٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo reham dil hain,' },
              { ar: 'سَيِّدُنَا أُذُنُ خَيْرٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo bhalai ki baat par kaan dharne wale hain,' },
              { ar: 'سَيِّدُنَا صَحِيحُ الْإِسْلَامِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo durust Islam wale hain.' },
            ].map((item, idx) => (
              <div key={idx} className="border-b border-stone-300 pb-1 text-center">
                <span className="font-arabic text-base font-bold text-stone-950 dir-rtl">{item.ar}</span>
                <span className="text-[11px] text-stone-700 block">{item.ro}</span>
              </div>
            ))}
          </div>
        </PageContainer>

        {/* ================= PAGE 29 (Book Page 28): ASMA' AN-NABI ﷺ & DUA ================= */}
        <PageContainer pageNum="۲۸" headerTitle="أَسْمَاءُ النَّبِيِّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ" headerRo="Asma' an-Nabi ﷺ">
          <div className="space-y-1 pt-1">
            {[
              { ar: 'سَيِّدُ الْكَوْنَيْنِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'Dono jahanon ke sardar hain,' },
              { ar: 'سَيِّدُنَا عَيْنُ النَّعِيمِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo na’maton ka sarchashma hain,' },
              { ar: 'سَيِّدُنَا عَيْنُ الْغُرِّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo behtareen logon ke sardar hain,' },
              { ar: 'سَيِّدُنَا سَعْدُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo Allah ki taraf se barkat hain,' },
              { ar: 'سَيِّدُنَا سَعْدُ الْخَلْقِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo tamaam makhlooq ke liye sabab-e-sa’adat hain,' },
              { ar: 'سَيِّدُنَا خَطِيبُ الْأُمَمِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo ummaton ke waa’iz hain,' },
              { ar: 'سَيِّدُنَا عَلَمُ الْهُدَى صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo hidayat ka aalam hain,' },
              { ar: 'سَيِّدُنَا كَاشِفُ الْكُرَبِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo dafa’-e-masa’ib ka zariya hain,' },
              { ar: 'سَيِّدُنَا رَافِعُ الرُّتَبِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo rafe’-e-darjaat ka waseela hain,' },
              { ar: 'سَيِّدُنَا عِزُّ الْعَرَبِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo Arab ki shaan-o-shaukat hain,' },
              { ar: 'سَيِّدُنَا صَاحِبُ الْفَرَجِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', ro: 'hamare Aaqa ﷺ jo kushadgi ka sabab hain,' },
            ].map((item, idx) => (
              <div key={idx} className="border-b border-stone-300 pb-1 text-center">
                <span className="font-arabic text-base font-bold text-stone-950 dir-rtl">{item.ar}</span>
                <span className="text-[11px] text-stone-700 block">{item.ro}</span>
              </div>
            ))}
          </div>

          <div className="border-t-2 border-stone-800 pt-2 mt-2 space-y-1">
            <InterlinearRow
              ar="صَلَّى اللهُ عَلَيْهِ وَعَلَى آلِهِ"
              ro="Aap par aur Aap ki aal par Allah Ta’ala ki rehmatein hon."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ يَا رَبِّ بِجَاهِ نَبِيِّكَ الْمُصْطَفَى وَرَسُولِكَ الْمُرْتَضَى"
              ro="Ae Allah! Ae hamare Parwardigar! Tujhe apne bargazeeda nabi aur apne pasandeeda rasool ka waste,"
            />
            <InterlinearRow
              ar="طَهِّرْ قُلُوبَنَا مِنْ كُلِّ وَصْفٍ يُبَاعِدُنَا عَنْ مُشَاهَدَتِكَ وَمَحَبَّتِكَ وَأَمِتْنَا"
              ro="hamare dilon ko har aisi khuslat se paak kar de jo hamein Tere mushahade aur Teri muhabbat se door kar de, aur hamein maut de"
            />
          </div>
        </PageContainer>

        {/* ================= PAGE 30 (Book Page 29): CONCLUDING DUA OF ASMA' AN-NABI ================= */}
        <PageContainer pageNum="۲۹" headerTitle="أَسْمَاءُ النَّبِيِّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ" headerRo="Khatm Asma' an-Nabi ﷺ">
          <div className="flex-1 flex flex-col justify-around py-4">
            <InterlinearRow
              ar="عَلَى السُّنَّةِ وَالْجَمَاعَةِ وَالشَّوْقِ إِلَى لِقَائِكَ"
              ro="Ahl-e-Sunnat wal-Jama’at ke tareeqe aur apni mulaqat ke ishtiyaq par,"
            />
            <InterlinearRow
              ar="يَا ذَا الْجَلَالِ وَالْإِكْرَامِ"
              ro="ae Jalal-o-Ikram wale Allah!"
            />
            <InterlinearRow
              ar="وَصَلَّى اللهُ عَلَى سَيِّدِنَا وَمَوْلَانَا مُحَمَّدٍ"
              ro="Aur ae Allah! Syedna wa Maulana Hazrat Muhammad ﷺ par"
            />
            <InterlinearRow
              ar="وَعَلَى آلِهِ وَصَحْبِهِ وَسَلَّمَ تَسْلِيمًا"
              ro="aur un ke tamaam aal wa ashab par khoob salat-o-salam nazil farma,"
            />
            <InterlinearRow
              ar="وَالْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ"
              ro="aur tamaam tareefein Allah hi ke liye hain jo tamaam jahanon ka Rab aur Parwardigar hai."
            />
          </div>

          <div className="my-4 text-center">
            <div className="inline-block border border-amber-800/60 px-5 py-1.5 rounded-full bg-amber-50 text-amber-900 font-cinzel text-xs font-bold tracking-widest uppercase">
              Khatm Asmā’ an-Nabī ﷺ (All 201 Names Completed)
            </div>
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
          <header className="flex justify-between items-center border-b border-stone-400 pb-2 mb-3 text-xs font-semibold text-stone-700">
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

function InterlinearRow({ ar, ro }) {
  return (
    <div className="border-b border-stone-800 pb-2.5 mb-2 text-center">
      <div className="font-arabic text-lg sm:text-xl font-bold text-stone-950 dir-rtl leading-loose">{ar}</div>
      <div className="text-xs sm:text-[12.5px] text-stone-700 leading-normal font-sans mt-0.5">{ro}</div>
    </div>
  );
}