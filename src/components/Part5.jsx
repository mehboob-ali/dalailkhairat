import React from 'react';

export default function Part5() {
  return (
    <div className="min-h-screen bg-stone-950 text-stone-900 font-sans p-2 sm:p-6 flex flex-col items-center">
      {/* Classical Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,700&family=Cinzel:wght@600;700&family=Scheherazade+New:wght@600;700&display=swap');
        .font-arabic { font-family: 'Amiri', 'Scheherazade New', serif; }
        .font-cinzel { font-family: 'Cinzel', serif; }
        .dir-rtl { direction: rtl; }
      `}</style>

      <main className="w-full flex flex-col items-center gap-10">

        {/* ================= PAGE 40 (Book Page 40): HIZB 1 (MONDAY) ================= */}
        <PageContainer pageNum="40" headerTitle="يَوْمُ الاِثْنَيْنِ / پِير" headerRo="Yaum al-Ithnayn (Monday)">
          <div className="flex-1 flex flex-col justify-around">
            <InterlinearRow
              ar="اَللّٰهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ"
              ro="Allahumma barik 'ala Muhammadin wa 'ala aali Muhammadin kama barakta"
            />
            <InterlinearRow
              ar="عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ"
              ro="'ala Ibraheema wa 'ala aali Ibraheema innaka Hameedun Majeed."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ وَتَرَحَّمْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا"
              ro="Allahumma wa tarahham 'ala Muhammadin wa 'ala aali Muhammadin kama"
            />
            <InterlinearRow
              ar="تَرَحَّمْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ"
              ro="tarahhamta 'ala Ibraheema wa 'ala aali Ibraheema innaka"
            />
            <InterlinearRow
              ar="حَمِيدٌ مَجِيدٌ"
              ro="Hameedun Majeed."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ وَتَحَنَّنْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا"
              ro="Allahumma wa tahannan 'ala Muhammadin wa 'ala aali Muhammadin kama"
            />
            <InterlinearRow
              ar="تَحَنَّنْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ"
              ro="tahannanta 'ala Ibraheema wa 'ala aali Ibraheema innaka"
            />
            <InterlinearRow
              ar="حَمِيدٌ مَجِيدٌ"
              ro="Hameedun Majeed."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ وَسَلِّمْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا"
              ro="Allahumma wa sallim 'ala Muhammadin wa 'ala aali Muhammadin kama"
            />
          </div>
        </PageContainer>

        {/* ================= PAGE 41 (Book Page 41): HIZB 1 (MONDAY) ================= */}
        <PageContainer pageNum="41" headerTitle="يَوْمُ الاِثْنَيْنِ / پِير" headerRo="Yaum al-Ithnayn (Monday)">
          <div className="flex-1 flex flex-col justify-around">
            <InterlinearRow
              ar="سَلَّمْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ"
              ro="sallamta 'ala Ibraheema wa 'ala aali Ibraheema innaka"
            />
            <InterlinearRow
              ar="حَمِيدٌ مَجِيدٌ"
              ro="Hameedun Majeed."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ وَارْحَمْ"
              ro="Allahumma salli 'ala Muhammadin wa 'ala aali Muhammadin warham"
            />
            <InterlinearRow
              ar="مُحَمَّدًا وَآلَ مُحَمَّدٍ وَبَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ"
              ro="Muhammadan wa aala Muhammadin wa barik 'ala Muhammadin wa 'ala aali Muhammadin"
            />
            <InterlinearRow
              ar="كَمَا صَلَّيْتَ وَرَحِمْتَ وَبَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى"
              ro="kama sallayta wa rahimta wa barakta 'ala Ibraheema wa 'ala"
            />
            <InterlinearRow
              ar="آلِ إِبْرَاهِيمَ فِي الْعَالَمِينَ إِنَّكَ حَمِيدٌ مَجِيدٌ"
              ro="aali Ibraheema fil-'alameena innaka Hameedun Majeed."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ صَلِّ عَلَى مُحَمَّدٍ النَّبِيِّ وَأَزْوَاجِهِ أُمَّهَاتِ"
              ro="Allahumma salli 'ala Muhammadinin-Nabiyyi wa azwajihi ummahatil-"
            />
            <InterlinearRow
              ar="الْمُؤْمِنِينَ وَذُرِّيَّتِهِ وَأَهْلِ بَيْتِهِ كَمَا صَلَّيْتَ عَلَى"
              ro="mu'mineena wa dhurriyyatihi wa ahli baytihi kama sallayta 'ala"
            />
            <InterlinearRow
              ar="إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ"
              ro="Ibraheema innaka Hameedun Majeed."
            />
          </div>
        </PageContainer>

        {/* ================= PAGE 42 (Book Page 42): HIZB 1 (MONDAY) ================= */}
        <PageContainer pageNum="42" headerTitle="يَوْمُ الاِثْنَيْنِ / پِير" headerRo="Yaum al-Ithnayn (Monday)">
          <div className="flex-1 flex flex-col justify-around">
            <InterlinearRow
              ar="اَللّٰهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ"
              ro="Allahumma barik 'ala Muhammadin wa 'ala aali Muhammadin"
            />
            <InterlinearRow
              ar="كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ"
              ro="kama barakta 'ala Ibraheema innaka Hameedun Majeed."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ دَاحِيَ الْمَدْحُوَّاتِ وَبَارِئَ الْمَسْمُوكَاتِ وَجَبَّارَ"
              ro="Allahumma dahiyal-madhuwwati wa bari'al-masmookati wa jabbara"
            />
            <InterlinearRow
              ar="الْقُلُوبِ عَلَى فِطْرَتِهَا شَقِيِّهَا وَسَعِيدِهَا اجْعَلْ"
              ro="al-quloobi 'ala fitratiha shaqiyyeeha wa sa'eediha ij'al"
            />
            <InterlinearRow
              ar="شَرَائِفَ صَلَوَاتِكَ وَنَوَامِيَ بَرَكَاتِكَ وَرَأْفَةَ تَحَنُّنِكَ"
              ro="shara'ifa salawatika wa nawamiya barakatika wa ra'fata tahannunika"
            />
            <InterlinearRow
              ar="عَلَى مُحَمَّدٍ عَبْدِكَ وَرَسُولِكَ الْفَاتِحِ لِمَا أُغْلِقَ"
              ro="'ala Muhammadin 'abdika wa rasoolikal-fatihi lima ughliqa"
            />
            <InterlinearRow
              ar="وَالْخَاتِمِ لِمَا سَبَقَ وَالْمُعْلِنِ الْحَقَّ بِالْحَقِّ وَالدَّامِغِ"
              ro="wal-khatimi lima sabaqa wal-mu'linil-haqqa bil-haqqi wad-damighi"
            />
            <InterlinearRow
              ar="لِجَيْشَاتِ الْأَبَاطِيلِ كَمَا حُمِّلَ فَاضْطَلَعَ بِأَمْرِكَ"
              ro="lijayshatil-abateeli kama hummila fadtala'a bi-amrika"
            />
            <InterlinearRow
              ar="بِطَاعَتِكَ مُسْتَوْفِزًا فِي مَرْضَاتِكَ وَاعِيًا لِوَحْيِكَ"
              ro="bita'atika mustawfizan fee mardatika wa'iyan li-wahyika"
            />
          </div>
        </PageContainer>

        {/* ================= PAGE 43 (Book Page 43): HIZB 1 (MONDAY) ================= */}
        <PageContainer pageNum="43" headerTitle="يَوْمُ الاِثْنَيْنِ / پِير" headerRo="Yaum al-Ithnayn (Monday)">
          <div className="flex-1 flex flex-col justify-around">
            <InterlinearRow
              ar="حَافِظًا لِعَهْدِكَ مَاضِيًا عَلَى نَفَاذِ أَمْرِكَ حَتَّى أَوْرَى"
              ro="hafizan li'ahdika madiyan 'ala nafadhi amrika hatta awra"
            />
            <InterlinearRow
              ar="قَبَسًا لِقَابِسٍ آلَاءُ اللهِ تَصِلُ بِأَهْلِهِ أَسْبَابَهُ بِهِ"
              ro="qabasan li-qabisin ala'ul-Lahi tasilu bi-ahlihi asbabahu bihi"
            />
            <InterlinearRow
              ar="هُدِيَتِ الْقُلُوبُ بَعْدَ خَوْضَاتِ الْفِتَنِ وَالْإِثْمِ"
              ro="hudiyatil-quloobu ba'da khawdatil-fitani wal-ithmi"
            />
            <InterlinearRow
              ar="وَأَبْهَجَ مُوْضِحَاتِ الْأَعْلَامِ وَنَائِرَاتِ الْأَحْكَامِ"
              ro="wa abhaja moodihatil-a'lami wa na'iratil-ahkami"
            />
            <InterlinearRow
              ar="وَمُنِيرَاتِ الْإِسْلَامِ فَهُوَ أَمِينُكَ الْمَأْمُونُ وَخَازِنُ"
              ro="wa muneeratil-islami fahuwa ameenukal-ma'moonu wa khazinu"
            />
            <InterlinearRow
              ar="عِلْمِكَ الْمَخْزُونِ وَشَهِيدُكَ يَوْمَ الدِّينِ وَبَعِيثُكَ"
              ro="'ilmikal-makhzooni wa shaheeduka yawmad-deeni wa ba'eethuka"
            />
            <InterlinearRow
              ar="نِعْمَةً وَرَسُولُكَ بِالْحَقِّ رَحْمَةً اَللَّهُمَّ افْسَحْ لَهُ فِي"
              ro="ni'matan wa rasooluka bil-haqqi rahmatan, Allahummafsah lahu fee"
            />
            <InterlinearRow
              ar="عَدْنِكَ وَاجْزِهِ مُضَاعَفَاتِ الْخَيْرِ مِنْ فَضْلِكَ"
              ro="'adnika wajzihi muda'afatil-khayri min fadlika"
            />
            <InterlinearRow
              ar="مُهَنَّآتٍ لَهُ غَيْرَ مُكَدَّرَاتٍ مِنْ فَوْزِ ثَوَابِكَ الْمَحْلُولِ"
              ro="muhanna'atin lahu ghayra mukaddaratin min fawzi thawabikal-mahlooli"
            />
          </div>
        </PageContainer>

        {/* ================= PAGE 44 (Book Page 44): HIZB 1 (MONDAY) ================= */}
        <PageContainer pageNum="44" headerTitle="يَوْمُ الاِثْنَيْنِ / پِير" headerRo="Yaum al-Ithnayn (Monday)">
          <div className="flex-1 flex flex-col justify-around">
            <InterlinearRow
              ar="وَجَزِيلِ عَطَائِكَ الْمَعْلُولِ اَللَّهُمَّ أَعْلِ عَلَى بِنَاءِ"
              ro="wa jazeeli 'ata'ikal-ma'looli, Allahumma a'li 'ala bina'in-"
            />
            <InterlinearRow
              ar="النَّاسِ بِنَاءَهُ وَأَكْرِمْ مَثْوَاهُ لَدَيْكَ وَنُزُلَهُ وَأَتْمِمْ لَهُ"
              ro="nasi bina'ahu wa akrim mathwahu ladayka wa nuzulahu wa atmim lahu"
            />
            <InterlinearRow
              ar="نُورَهُ وَاجْزِهِ مِنِ ابْتِعَاثِكَ لَهُ مَقْبُولَ الشَّهَادَةِ"
              ro="noorahu wajzihi minibti'athika lahu maqboolash-shahadati"
            />
            <InterlinearRow
              ar="وَمَرْضِيَّ الْمَقَالَةِ ذَا مَنْطِقٍ عَدْلٍ وَخُطَّةٍ فَصْلٍ"
              ro="wa mardiyyal-maqalati dha mantiqin 'adlin wa khuttatin faslin"
            />
            <InterlinearRow
              ar="وَبُرْهَانٍ عَظِيمٍ"
              ro="wa burhanin 'azeem."
            />
            <InterlinearRow
              ar="إِنَّ اللهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ ۚ يَا أَيُّهَا الَّذِينَ"
              ro="Inna Allaha wa mala'ikatahu yusalloona 'alan-Nabiyyi, ya ayyuhalladheena"
            />
            <InterlinearRow
              ar="آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا"
              ro="aamanoo salloo 'alayhi wa sallimoo tasleema."
            />
            <InterlinearRow
              ar="لَبَّيْكَ اللَّهُمَّ رَبِّي وَسَعْدَيْكَ صَلَوَاتُ اللهِ الْبَرِّ"
              ro="Labbayk-Allahumma Rabbi wa sa'dayka salawatul-Lahir-Rabbil-Barri"
            />
            <InterlinearRow
              ar="الرَّحِيمِ وَالْمَلَائِكَةِ الْمُقَرَّبِينَ وَالنَّبِيِّينَ"
              ro="ar-Raheemi wal-mala'ikatil-muqarrabeena wan-nabiyyeena"
            />
          </div>
        </PageContainer>

        {/* ================= PAGE 45 (Book Page 45): HIZB 1 (MONDAY) ================= */}
        <PageContainer pageNum="45" headerTitle="يَوْمُ الاِثْنَيْنِ / پِير" headerRo="Yaum al-Ithnayn (Monday)">
          <div className="flex-1 flex flex-col justify-around">
            <InterlinearRow
              ar="وَالصِّدِّيقِينَ وَالشُّهَدَاءِ وَالصَّالِحِينَ وَمَا سَبَّحَ لَكَ"
              ro="was-siddeeqeena wash-shuhada'i was-saliheena wa ma sabbaha laka"
            />
            <InterlinearRow
              ar="مِنْ شَيْءٍ يَا رَبَّ الْعَالَمِينَ عَلَى سَيِّدِنَا مُحَمَّدِ بْنِ"
              ro="min shay'in ya Rabbal-'Aalameena 'ala Sayyidina Muhammadibni"
            />
            <InterlinearRow
              ar="عَبْدِ اللهِ خَاتَمِ النَّبِيِّينَ وَسَيِّدِ الْمُرْسَلِينَ وَإِمَامِ"
              ro="'Abdillahi Khatamin-Nabiyyeena wa Sayyidil-Mursaleena wa Imamil-"
            />
            <InterlinearRow
              ar="الْمُتَّقِينَ وَرَسُولِ رَبِّ الْعَالَمِينَ الشَّاهِدِ الْبَشِيرِ"
              ro="Muttaqeena wa Rasooli Rabbil-'Aalameena ash-Shahidil-Basheeri"
            />
            <InterlinearRow
              ar="الدَّاعِي إِلَيْكَ بِإِذْنِكَ السِّرَاجِ الْمُنِيرِ وَعَلَيْهِ"
              ro="ad-Da'ee ilayka bi-idhnika as-Sirajil-Muneeri wa 'alayhi"
            />
            <InterlinearRow
              ar="السَّلَامُ اَللَّهُمَّ اجْعَلْ صَلَوَاتِكَ وَبَرَكَاتِكَ"
              ro="as-Salamu, Allahummaj'al salawatika wa barakatika"
            />
            <InterlinearRow
              ar="وَرَحْمَتَكَ عَلَى سَيِّدِ الْمُرْسَلِينَ وَإِمَامِ الْمُتَّقِينَ"
              ro="wa rahmataka 'ala Sayyidil-Mursaleena wa Imamil-Muttaqeena"
            />
            <InterlinearRow
              ar="وَخَاتَمِ النَّبِيِّينَ مُحَمَّدٍ عَبْدِكَ وَرَسُولِكَ إِمَامِ"
              ro="wa Khatamin-Nabiyyeena Muhammadin 'abdika wa rasoolika Imamil-"
            />
            <InterlinearRow
              ar="الْخَيْرِ وَقَائِدِ الْخَيْرِ وَرَسُولِ الرَّحْمَةِ اَللَّهُمَّ ابْعَثْهُ"
              ro="Khayri wa Qa'idil-Khayri wa Rasoolir-Rahmati, Allahummab'athhu"
            />
          </div>
        </PageContainer>

        {/* ================= PAGE 46 (Book Page 46): HIZB 1 (MONDAY) ================= */}
        <PageContainer pageNum="46" headerTitle="يَوْمُ الاِثْنَيْنِ / پِير" headerRo="Yaum al-Ithnayn (Monday)">
          <div className="flex-1 flex flex-col justify-around">
            <InterlinearRow
              ar="مَقَامًا مَحْمُودًا يَغْبِطُهُ فِيهِ الْأَوَّلُونَ وَالْآخِرُونَ"
              ro="maqamam-mahmooday-yaghbituhu feehil-awwaloona wal-akhiroon."
            />
            <InterlinearRow
              ar="اَللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ"
              ro="Allahumma salli 'ala Muhammadin wa 'ala aali Muhammadin kama sallayta"
            />
            <InterlinearRow
              ar="عَلَى إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ اَللَّهُمَّ بَارِكْ عَلَى"
              ro="'ala Ibraheema innaka Hameedun Majeed. Allahumma barik 'ala"
            />
            <InterlinearRow
              ar="مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ"
              ro="Muhammadin wa 'ala aali Muhammadin kama barakta 'ala Ibraheema"
            />
            <InterlinearRow
              ar="إِنَّكَ حَمِيدٌ مَجِيدٌ"
              ro="innaka Hameedun Majeed."
            />
            <InterlinearRow
              ar="اَللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِهِ وَأَصْحَابِهِ وَأَوْلَادِهِ"
              ro="Allahumma salli 'ala Muhammadin wa 'ala aalihi wa ashabihi wa awladihi"
            />
            <InterlinearRow
              ar="وَأَزْوَاجِهِ وَذُرِّيَّتِهِ وَأَهْلِ بَيْتِهِ وَأَصْهَارِهِ وَأَنْصَارِهِ"
              ro="wa azwajihi wa dhurriyyatihi wa ahli baytihi wa asharihi wa ansarihi"
            />
            <InterlinearRow
              ar="وَأَشْيَاعِهِ وَمُحِبِّيهِ وَأُمَّتِهِ وَعَلَيْنَا مَعَهُمْ أَجْمَعِينَ"
              ro="wa ashya'ihi wa muhibbeehi wa ummatihi wa 'alayna ma'ahum ajma'een,"
            />
            <InterlinearRow
              ar="يَا أَرْحَمَ الرَّاحِمِينَ"
              ro="ya Arhamar-Rahimeen."
            />
          </div>
        </PageContainer>

        {/* ================= PAGE 47 (Book Page 47): HIZB 1 (MONDAY) ================= */}
        <PageContainer pageNum="47" headerTitle="يَوْمُ الاِثْنَيْنِ / پِير" headerRo="Yaum al-Ithnayn (Monday)">
          <div className="flex-1 flex flex-col justify-around">
            <InterlinearRow
              ar="اَللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ عَدَدَ مَنْ صَلَّى عَلَيْهِ"
              ro="Allahumma salli 'ala Muhammadin 'adada man salla 'alayh,"
            />
            <InterlinearRow
              ar="وَصَلِّ عَلَى مُحَمَّدٍ عَدَدَ مَنْ لَمْ يُصَلِّ عَلَيْهِ"
              ro="wa salli 'ala Muhammadin 'adada mal-lam yusalli 'alayh,"
            />
            <InterlinearRow
              ar="وَصَلِّ عَلَى مُحَمَّدٍ كَمَا أَمَرْتَنَا بِالصَّلَاةِ عَلَيْهِ"
              ro="wa salli 'ala Muhammadin kama amartana bis-salati 'alayh,"
            />
            <InterlinearRow
              ar="وَصَلِّ عَلَى مُحَمَّدٍ كَمَا تُحِبُّ أَنْ يُصَلَّى عَلَيْهِ"
              ro="wa salli 'ala Muhammadin kama tuhibbu ay-yusalla 'alayh."
            />
            <InterlinearRow
              ar="اَللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا أَمَرْتَنَا"
              ro="Allahumma salli 'ala Muhammadin wa 'ala aali Muhammadin kama amartana"
            />
            <InterlinearRow
              ar="أَنْ نُصَلِّيَ عَلَيْهِ"
              ro="an nusalliya 'alayh."
            />
            <InterlinearRow
              ar="اَللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا هُوَ أَهْلُهُ"
              ro="Allahumma salli 'ala Muhammadin wa 'ala aali Muhammadin kama huwa ahluh."
            />
            <InterlinearRow
              ar="اَللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا تُحِبُّ"
              ro="Allahumma salli 'ala Muhammadin wa 'ala aali Muhammadin kama tuhibbu"
            />
            <InterlinearRow
              ar="وَتَرْضَاهُ لَهُ"
              ro="wa tardahu lah."
            />
          </div>
        </PageContainer>

        {/* ================= PAGE 48 (Book Page 48): HIZB 1 (MONDAY) ================= */}
        <PageContainer pageNum="48" headerTitle="يَوْمُ الاِثْنَيْنِ / پِير" headerRo="Yaum al-Ithnayn (Monday)">
          <div className="flex-1 flex flex-col justify-around">
            <InterlinearRow
              ar="اَللَّهُمَّ يَا رَبَّ مُحَمَّدٍ وَآلِ مُحَمَّدٍ صَلِّ عَلَى مُحَمَّدٍ وَآلِ"
              ro="Allahumma ya Rabba Muhammadin wa aali Muhammadin salli 'ala Muhammadin wa aali"
            />
            <InterlinearRow
              ar="مُحَمَّدٍ وَأَعْطِ مُحَمَّدًا الدَّرَجَةَ وَ الْوَسِيلَةَ فِي الْجَنَّةِ"
              ro="Muhammadin wa a'ti Muhammadanid-darajata wal-waseelata fil-Jannah."
            />
            <InterlinearRow
              ar="اَللَّهُمَّ يَا رَبَّ مُحَمَّدٍ وَآلِ مُحَمَّدٍ اجْزِ مُحَمَّدًا صَلَّى اللهُ"
              ro="Allahumma ya Rabba Muhammadin wa aali Muhammadin ijzi Muhammadan Sallallahu"
            />
            <InterlinearRow
              ar="عَلَيْهِ وَسَلَّمَ مَا هُوَ أَهْلُهُ"
              ro="'Alayhi Wa Sallama ma huwa ahluh."
            />
            <InterlinearRow
              ar="اَللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ وَعَلَى"
              ro="Allahumma salli 'ala Muhammadin wa 'ala aali Muhammadin wa 'ala"
            />
            <InterlinearRow
              ar="أَهْلِ بَيْتِهِ"
              ro="ahli baytih."
            />
            <InterlinearRow
              ar="اَللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ حَتَّى لَا يَبْقَى"
              ro="Allahumma salli 'ala Muhammadin wa 'ala aali Muhammadin hatta la yabqa"
            />
            <InterlinearRow
              ar="مِنَ الصَّلَاةِ شَيْءٌ وَارْحَمْ مُحَمَّدًا وَآلَ مُحَمَّدٍ حَتَّى"
              ro="minas-salati shay'un, warham Muhammadan wa aala Muhammadin hatta"
            />
            <InterlinearRow
              ar="لَا يَبْقَى مِنَ الرَّحْمَةِ شَيْءٌ وَبَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ"
              ro="la yabqa minar-rahmati shay'un, wa barik 'ala Muhammadin wa 'ala aali"
            />
          </div>
        </PageContainer>

        {/* ================= PAGE 49 (Book Page 49): HIZB 1 (MONDAY) ================= */}
        <PageContainer pageNum="49" headerTitle="يَوْمُ الاِثْنَيْنِ / پِير" headerRo="Yaum al-Ithnayn (Monday)">
          <div className="flex-1 flex flex-col justify-around">
            <InterlinearRow
              ar="مُحَمَّدٍ حَتَّى لَا يَبْقَى مِنَ الْبَرَكَةِ شَيْءٌ وَسَلِّمْ عَلَى"
              ro="Muhammadin hatta la yabqa minal-barakati shay'un, wa sallim 'ala"
            />
            <InterlinearRow
              ar="مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ حَتَّى لَا يَبْقَى مِنَ السَّلَامِ شَيْءٌ"
              ro="Muhammadin wa 'ala aali Muhammadin hatta la yabqa minas-salami shay'un."
            />
            <InterlinearRow
              ar="اَللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ فِي الْأَوَّلِينَ وَصَلِّ عَلَى مُحَمَّدٍ"
              ro="Allahumma salli 'ala Muhammadin fil-awwaleena wa salli 'ala Muhammadin"
            />
            <InterlinearRow
              ar="فِي الْآخِرِينَ وَصَلِّ عَلَى مُحَمَّدٍ فِي النَّبِيِّينَ وَصَلِّ عَلَى"
              ro="fil-akhireena wa salli 'ala Muhammadin fin-nabiyyeena wa salli 'ala"
            />
            <InterlinearRow
              ar="مُحَمَّدٍ فِي الْمُرْسَلِينَ وَصَلِّ عَلَى مُحَمَّدٍ فِي الْمَلَإِ"
              ro="Muhammadin fil-mursaleena wa salli 'ala Muhammadin fil-mala'il-"
            />
            <InterlinearRow
              ar="الْأَعْلَى إِلَى يَوْمِ الدِّينِ"
              ro="a'la ila yawmid-deen."
            />
            <InterlinearRow
              ar="اَللَّهُمَّ أَعْطِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ وَالشَّرَفَ"
              ro="Allahumma a'ti Muhammadanil-waseelata wal-fadeelata wash-sharafa"
            />
            <InterlinearRow
              ar="وَالدَّرَجَةَ الْكَبِيرَةَ"
              ro="wad-darajatal-kabeerah."
            />
            <InterlinearRow
              ar="اَللَّهُمَّ إِنِّي آمَنْتُ بِمُحَمَّدٍ وَلَمْ أَرَهُ فَلَا تَحْرِمْنِي فِي"
              ro="Allahumma inni aamantu bi-Muhammadin wa lam arahu fala tahrimni fee"
            />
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
            <span className="font-cinzel text-xs font-bold text-stone-800">{headerRo || `Page ${pageNum}`}</span>
            <span>Al-Meezan Publishers</span>
          </footer>
        </div>
      </div>
    </article>
  );
}

function InterlinearRow({ ar, ro }) {
  return (
    <div className="border-b border-stone-800 pb-2 mb-2 text-center">
      <div className="font-arabic text-lg sm:text-xl font-bold text-stone-950 dir-rtl leading-relaxed">{ar}</div>
      <div className="text-xs sm:text-[12.5px] text-stone-700 leading-normal font-sans mt-0.5">{ro}</div>
    </div>
  );
}