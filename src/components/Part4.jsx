import React from 'react';

export default function Part4() {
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

        {/* ================= PAGE 30 (Book Page 30): SIFAT AR-RAWDAH ================= */}
        <PageContainer pageNum="30" headerTitle="صِفَةُ رَوْضَةِ رَسُولِ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ" headerRo="Sifat Rawdat Rasulillah ﷺ">
          <div className="mx-auto text-center border-2 border-double border-amber-800/60 rounded-full py-1.5 px-8 mb-4 bg-amber-50/60 max-w-md">
            <h2 className="font-arabic text-2xl font-bold text-emerald-900">صِفَةُ رَوْضَةِ رَسُولِ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ</h2>
            <p className="text-[10px] font-cinzel font-bold text-amber-900 tracking-wider">
              Description of the Sacred Chamber (Rawdah Sharif)
            </p>
          </div>

          <div className="flex-1 flex flex-col justify-around">
            <InterlinearRow
              ar="هٰذِهِ صِفَةُ الرَّوْضَةِ الْمُبَارَكَةِ الَّتِي دُفِنَ فِيهَا"
              ro="Yeh Rawzah-e-Mubarak ka androoni naqsha hai jahan Rasoolullah ﷺ"
            />
            <InterlinearRow
              ar="رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ وَصَاحِبَاهُ"
              ro="aur Aap ﷺ ke dono rafeeq"
            />
            <InterlinearRow
              ar="أَبُو بَكْرٍ وَعُمَرُ رَضِيَ اللهُ عَنْهُمَا هٰكَذَا ذَكَرَهُ عُرْوَةُ"
              ro="Hazrat Abu Bakr (Radiyallahu 'Anhu) aur Hazrat Umar (Radiyallahu 'Anhu) aaram farma rahe hain, is tarah zikr kiya hai Urwah"
            />
            <InterlinearRow
              ar="بْنُ الزُّبَيْرِ رَضِيَ اللهُ عَنْهُمَا قَالَ دُفِنَ رَسُولُ اللهِ"
              ro="bin az-Zubair (Radiyallahu 'Anhuma) ne, unhon ne farmaya ke Nabi Akram ﷺ ki aaramgah"
            />
            <InterlinearRow
              ar="صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ فِي السَّهْوَةِ وَدُفِنَ أَبُو بَكْرٍ"
              ro="chabootray mein bani hui hai aur Hazrat Abu Bakr"
            />
            <InterlinearRow
              ar="الصِّدِّيقُ رَضِيَ اللهُ عَنْهُ خَلْفَ رَسُولِ اللهِ صَلَّى اللهُ"
              ro="as-Siddiq (Radiyallahu 'Anhu) ki tadfeen Rasoolullah ﷺ ke peeche"
            />
            <InterlinearRow
              ar="عَلَيْهِ وَسَلَّمَ وَدُفِنَ عُمَرُ بْنُ الْخَطَّابِ رَضِيَ اللهُ عَنْهُ"
              ro="amal mein aayi, aur Hazrat Umar bin al-Khattab (Radiyallahu 'Anhu) ki tadfeen"
            />
          </div>
        </PageContainer>

        {/* ================= PAGE 31 (Book Page 31): SIFAT AR-RAWDAH (PART 2) ================= */}
        <PageContainer pageNum="31" headerTitle="صِفَةُ رَوْضَةِ رَسُولِ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ" headerRo="Sifat Rawdat Rasulillah ﷺ">
          <div className="flex-1 flex flex-col justify-around pt-2">
            <InterlinearRow
              ar="عِنْدَ رِجْلَيْ أَبِي بَكْرٍ الصِّدِّيقِ رَضِيَ اللهُ عَنْهُ"
              ro="Hazrat Abu Bakr as-Siddiq (Radiyallahu 'Anhu) ke qadmon ki taraf amal mein laayi gayi,"
            />
            <InterlinearRow
              ar="وَبَقِيَتِ السَّهْوَةُ الشَّرْقِيَّةُ فَارِغَةً فِيهَا مَوْضِعُ قَبْرٍ"
              ro="aur mashriqi chabootrah khali raha jahan ek qabr ki jagah baqi hai,"
            />
            <InterlinearRow
              ar="يُقَالُ لَهُ وَاللهُ أَعْلَمُ إِنَّ عِيسَى ابْنَ مَرْيَمَ عَلَيْهِمَا"
              ro="kaha jata hai (aur Allah Ta’ala hi haqeeqat se waqif hai) keh beshak Hazrat Isa Ibn Maryam (Alaihimas-Salam)"
            />
            <InterlinearRow
              ar="الصَّلَاةُ وَالسَّلَامُ يُدْفَنُ فِيهِ وَكَذٰلِكَ جَاءَ"
              ro="ka madfan isi hissay mein hoga aur isi tarah"
            />
            <InterlinearRow
              ar="فِي الْخَبَرِ عَنْ رَسُولِ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ"
              ro="khabar mein aaya hai Rasoolullah ﷺ se."
            />
            <InterlinearRow
              ar="وَقَالَتْ عَائِشَةُ رَضِيَ اللهُ عَنْهَا رَأَيْتُ ثَلَاثَةَ أَقْمَارٍ"
              ro="Aur Hazrat Aisha (Radiyallahu 'Anha) ne farmaya keh main ne teen chand dekhe"
            />
            <InterlinearRow
              ar="سُقُوطًا فِي حُجْرَتِي فَقَصَصْتُ رُؤْيَايَ عَلَى أَبِي بَكْرٍ"
              ro="apne hujre mein girtay hue, to main ne apna khwab Hazrat Abu Bakr"
            />
            <InterlinearRow
              ar="الصِّدِّيقِ رَضِيَ اللهُ عَنْهُ فَقَالَ لِي يَا عَائِشَةُ"
              ro="as-Siddiq (Radiyallahu 'Anhu) ke samne bayan kiya, to unhon ne mujh se farmaya: Ae Aisha!"
            />
            <InterlinearRow
              ar="لَيُدْفَنَنَّ فِي بَيْتِكِ ثَلَاثَةٌ هُمْ خَيْرُ أَهْلِ الْأَرْضِ"
              ro="yaqeenan tumhare ghar mein teen aisi hastiyan madfoon hongi jo zameen walon mein sab se behtar hain."
            />
          </div>
        </PageContainer>

        {/* ================= PAGE 32 (Book Page 32): SIFAT AR-RAWDAH (PART 3) ================= */}
        <PageContainer pageNum="32" headerTitle="صِفَةُ رَوْضَةِ رَسُولِ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ" headerRo="Sifat Rawdat Rasulillah ﷺ">
          <div className="flex-1 flex flex-col justify-around py-4">
            <InterlinearRow
              ar="فَلَمَّا تُوُفِّيَ رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ وَدُفِنَ"
              ro="Phir jab Rasoolullah ﷺ ka wisaal hua aur Aap madfoon hue"
            />
            <InterlinearRow
              ar="فِي بَيْتِي قَالَ لِي أَبُو بَكْرٍ الصِّدِّيقُ رَضِيَ اللهُ عَنْهُ"
              ro="mere ghar mein, to mujh se Hazrat Abu Bakr as-Siddiq (Radiyallahu 'Anhu) ne farmaya:"
            />
            <InterlinearRow
              ar="هٰذَا وَاحِدٌ مِنْ أَقْمَارِكِ وَهُوَ خَيْرُهُمْ صَلَّى اللهُ"
              ro="Yeh tumhare chandon mein se ek hai aur woh un sab mein behtareen hain, Allah Ta’ala un par"
            />
            <InterlinearRow
              ar="عَلَيْهِ وَعَلَى آلِهِ وَسَلَّمَ تَسْلِيمًا كَثِيرًا"
              ro="aur un ki aal par khoob kasrat se rehmat-o-salamati nazil farmaye."
            />
          </div>
        </PageContainer>

        {/* ================= PAGE 33 (Book Page 33): DU'A-UN-NIYYAH (PART 1) ================= */}
        <PageContainer pageNum="33" headerTitle="دُعَاءُ النِّيَّةِ" headerRo="Du‘ā’ an-Niyyah">
          <div className="mx-auto text-center border-2 border-double border-amber-800/60 rounded-full py-1.5 px-8 mb-3 bg-amber-50/60 max-w-sm">
            <h2 className="font-arabic text-2xl font-bold text-emerald-900">دُعَاءُ النِّيَّةِ</h2>
            <p className="text-[10px] font-cinzel font-bold text-amber-900 tracking-wider">
              Du‘ā’ an-Niyyah (Intention of Recitation)
            </p>
          </div>

          <div className="border-b border-stone-800 pb-2 mb-2 text-center">
            <div className="font-arabic text-xl font-bold text-stone-950 dir-rtl">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيمِ</div>
            <div className="text-[11px] text-stone-600">Allah ke naam se shuru jo be-hadd meherban nihayat reham karne wala hai.</div>
          </div>

          <div className="flex-1 flex flex-col justify-around">
            <InterlinearRow
              ar="اَلْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ حَسْبِيَ اللهُ وَنِعْمَ الْوَكِيلُ"
              ro="Al-Hamdu Lillahi Rabbil 'Aalameen, Hasbiya Allahu wa Ni'mal Wakeel,"
            />
            <InterlinearRow
              ar="وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللهِ الْعَلِيِّ الْعَظِيمِ"
              ro="Wa la hawla wa la quwwata illa billahil 'Aliyyil 'Azeem."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ إِنِّي أَبْرَأُ مِنْ حَوْلِي وَقُوَّتِي إِلَى حَوْلِكَ وَقُوَّتِكَ"
              ro="Allahumma inni abra'u min hawli wa quwwati ila hawlika wa quwwatik,"
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ إِنِّي نَوَيْتُ بِصَلَاتِي عَلَى النَّبِيِّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ"
              ro="Allahumma inni nawaytu bisalati 'alan-Nabiyyi Sallallahu Alaihi Wa Sallam"
            />
            <InterlinearRow
              ar="اِمْتِثَالًا لِأَمْرِكَ وَتَصْدِيقًا لِنَبِيِّكَ سَيِّدِنَا مُحَمَّدٍ صَلَّى اللهُ"
              ro="imtithalan li'amrika wa tasdeeqan li-Nabiyyika Sayyidina Muhammadin Sallallahu"
            />
            <InterlinearRow
              ar="عَلَيْهِ وَسَلَّمَ وَمَحَبَّةً فِيهِ وَشَوْقًا إِلَيْهِ وَتَعْظِيمًا لِقَدْرِهِ"
              ro="Alaihi Wa Sallama wa mahabbatan feehi wa shawqan ilayhi wa ta'zeeman li-qadrihi"
            />
          </div>
        </PageContainer>

        {/* ================= PAGE 34 (Book Page 34): DU'A-UN-NIYYAH (PART 2) ================= */}
        <PageContainer pageNum="34" headerTitle="دُعَاءُ النِّيَّةِ" headerRo="Du‘ā’ an-Niyyah">
          <div className="flex-1 flex flex-col justify-around">
            <InterlinearRow
              ar="وَكَوْنَهُ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ أَهْلًا لِذٰلِكَ فَتَقَبَّلْهَا مِنِّي"
              ro="wa kawnahu Sallallahu Alaihi Wa Sallama ahlan lidhalika fataqabbalha minni"
            />
            <InterlinearRow
              ar="بِفَضْلِكَ وَإِحْسَانِكَ وَأَزِلْ حِجَابَ الْغَفْلَةِ عَنْ قَلْبِي"
              ro="bifadlika wa ihsanika wa azil hijabal-ghaflati 'an qalbi"
            />
            <InterlinearRow
              ar="وَاجْعَلْنِي مِنْ عِبَادِكَ الصَّالِحِينَ"
              ro="waj'alni min 'ibadikas-saliheen."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ زِدْهُ شَرَفًا عَلَى شَرَفِهِ الَّذِي أَوْلَيْتَهُ وَعِزًّا عَلَى عِزِّهِ"
              ro="Allahumma zid-hu sharafan 'ala sharafihilladhi awlaytahu wa 'izzan 'ala 'izzihi"
            />
            <InterlinearRow
              ar="الَّذِي أَعْطَيْتَهُ وَنُورًا عَلَى نُورِهِ الَّذِي مِنْهُ خَلَقْتَهُ"
              ro="alladhi a'taytahu wa nooran 'ala noorihilladhi minhu khalaqtahu"
            />
            <InterlinearRow
              ar="وَأَعْلِ مَقَامَهُ فِي مَقَامَاتِ الْمُرْسَلِينَ وَدَرَجَتَهُ فِي"
              ro="wa a'li maqamahu fee maqamatil-mursaleena wa darajatahu fee"
            />
            <InterlinearRow
              ar="دَرَجَاتِ النَّبِيِّينَ وَأَسْأَلُكَ رِضَاكَ وَرِضَاهُ يَا رَبَّ الْعَالَمِينَ"
              ro="darajatin-nabiyyeena wa as'aluka ridaka wa ridahu ya Rabbal 'Aalameen"
            />
            <InterlinearRow
              ar="مَعَ الْعَافِيَةِ الدَّائِمَةِ وَالْمَوْتِ عَلَى الْكِتَابِ وَالسُّنَّةِ"
              ro="ma'al-'afiyatid-da'imati wal-mawti 'alal-kitabi was-sunnati"
            />
            <InterlinearRow
              ar="وَالْجَمَاعَةِ وَكَلِمَتَيِ الشَّهَادَةِ عَلَى تَحْقِيقِهَا مِنْ غَيْرِ تَبْدِيلٍ"
              ro="wal-jama'ati wa kalimatayish-shahadati 'ala tahqeeqiha min ghayri tabdeelin"
            />
          </div>
        </PageContainer>

        {/* ================= PAGE 35 (Book Page 35): DU'A-UN-NIYYAH (PART 3) ================= */}
        <PageContainer pageNum="35" headerTitle="دُعَاءُ النِّيَّةِ" headerRo="Du‘ā’ an-Niyyah">
          <div className="flex-1 flex flex-col justify-around">
            <InterlinearRow
              ar="وَتَغْيِيرٍ وَ اغْفِرْ لِي مَا ارْتَكَبْتُهُ بِمَنِّكَ وَفَضْلِكَ"
              ro="wa taghyeerin, waghfir lee ma-rtakabtuhu bimannika wa fadlika"
            />
            <InterlinearRow
              ar="وَجُودِكَ وَ كَرَمِكَ يَا أَرْحَمَ الرَّاحِمِينَ وَصَلَّى اللهُ عَلَى"
              ro="wa joodika wa karamika ya Arhamar-Rahimeen, wa Sallallahu 'ala"
            />
            <InterlinearRow
              ar="سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ وَسَلَّمَ تَسْلِيمًا"
              ro="Sayyidina Muhammadin wa 'ala aalihi wa sahbihi wa sallama tasleema."
            />
            <InterlinearRow
              ar="وَالْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ"
              ro="Wal-Hamdu Lillahi Rabbil 'Aalameen."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ جَدِّدْ وَجَرِّدْ فِي هٰذَا الْوَقْتِ وَفِي هٰذِهِ السَّاعَةِ مِنْ"
              ro="Allahumma jaddid wa jarrid fee hadhal-waqti wa fee hadhihis-sa'ati min"
            />
            <InterlinearRow
              ar="صَلَوَاتِكَ التَّامَّاتِ وَتَحِيَّاتِكَ الزَّاكِيَاتِ وَرِضْوَانِكَ"
              ro="salawatikat-tammati wa tahiyyatikaz-zakiyati wa ridwanika"
            />
            <InterlinearRow
              ar="الْأَكْبَرِ الْأَتَمِّ الْأَدْوَمِ عَلَى أَكْمَلِ عَبْدٍ لَكَ فِي هٰذَا"
              ro="al-akbaril-atammi al-adwami 'ala akmali 'abdin laka fee hadhal"
            />
            <InterlinearRow
              ar="الْعَالَمِ مِنْ بَنِي آدَمَ الَّذِي أَقَمْتَهُ لَكَ ظِلًّا وَجَعَلْتَهُ"
              ro="'alami min bani Adama alladhi aqamtahu laka zillan wa ja'altahu"
            />
            <InterlinearRow
              ar="لِحَوَائِجِ خَلْقِكَ قِبْلَةً وَمَحَلًّا وَاصْطَفَيْتَهُ لِنَفْسِكَ"
              ro="lihawa'iji khalqika qiblatan wa mahallan wastafaytahu linafsika"
            />
          </div>
        </PageContainer>

        {/* ================= PAGE 36 (Book Page 36): DU'A-UN-NIYYAH (PART 4) ================= */}
        <PageContainer pageNum="36" headerTitle="دُعَاءُ النِّيَّةِ" headerRo="Du‘ā’ an-Niyyah">
          <div className="flex-1 flex flex-col justify-around">
            <InterlinearRow
              ar="وَأَقَمْتَهُ بِحُجَّتِكَ وَأَظْهَرْتَهُ بِصُورَتِكَ وَاخْتَرْتَهُ مُسْتَوًى"
              ro="wa aqamtahu bihujjatika wa azhartahu bisooratika wakhtartahu mustawan"
            />
            <InterlinearRow
              ar="لِتَجَلِّيكَ وَمَنْزِلًا لِتَنْفِيذِ أَوَامِرِكَ وَنَوَاهِيكَ فِي أَرْضِكَ"
              ro="litajallika wa manzilan litanfeedhi awamirika wa nawāhika fee ardika"
            />
            <InterlinearRow
              ar="وَسَمَوَاتِكَ وَوَاسِطَةً بَيْنَكَ وَبَيْنَ مُكَوَّنَاتِكَ وَبَلِّغْ"
              ro="wa samawatika wa wasitatan baynaka wa bayna mukawwanatika wa balligh"
            />
            <InterlinearRow
              ar="سَلَامَ عَبْدِكَ هٰذَا إِلَيْهِ فَعَلَيْهِ مِنْكَ الْآنَ وَمِنْ"
              ro="salama 'abdika hadha ilayhi fa'alayhi minka al-ana wa min"
            />
            <InterlinearRow
              ar="عَبْدِكَ أَشْرَفُ الصَّلَوَاتِ وَأَفْضَلُ التَّحِيَّاتِ وَأَزْكَى"
              ro="'abdika ashrafus-salawati wa afdalut-tahiyyati wa azkat"
            />
            <InterlinearRow
              ar="التَّسْلِيمَاتِ اللّٰهُمَّ ذَكِّرْهُ بِي لِيَذْكُرَنِي عِنْدَكَ بِمَا"
              ro="tasleemati. Allahumma dhakkirhu bee liyadhkurani 'indaka bima"
            />
            <InterlinearRow
              ar="أَنْتَ أَعْلَمُ أَنَّهُ نَافِعٌ لِي عَاجِلًا وَآجِلًا عَلَى قَدْرِ مَعْرِفَتِهِ"
              ro="anta a'lamu annahu nafi'un lee 'ajilan wa aajilan 'ala qadri ma'rifatihi"
            />
            <InterlinearRow
              ar="بِكَ وَمَنْزِلَتِهِ لَدَيْكَ لَا عَلَى قَدْرِ عِلْمِي وَمُنْتَهَى فَهْمِي"
              ro="bika wa manzilatihi ladayka la 'ala qadri 'ilmee wa muntaha fahmee,"
            />
            <InterlinearRow
              ar="إِنَّكَ بِكُلِّ فَضْلٍ جَدِيرٌ وَعَلَى مَا تَشَاءُ قَدِيرٌ"
              ro="innaka bikulli fadlin jadeerun wa 'ala ma tasha'u qadeer."
            />
          </div>
        </PageContainer>

        {/* ================= PAGE 37 (Book Page 37): DU'A-UN-NIYYAH (PART 5) ================= */}
        <PageContainer pageNum="37" headerTitle="دُعَاءُ النِّيَّةِ" headerRo="Du‘ā’ an-Niyyah">
          <div className="flex-1 flex flex-col justify-around py-4">
            <InterlinearRow
              ar="اَللّٰهُمَّ اجْعَلْنِي مَحْبُوبًا فِي قَلْبِ الْإِنْسَانِ الْكَامِلِ وَحَبِّبْهُ فِيَّ"
              ro="Allahummaj'alni mahbooban fee qalbil-insanil-kamili (Muhammadin Sallallahu Alaihi Wa Sallam) wa habbibhu fiyya"
            />
            <InterlinearRow
              ar="وَصَلَّى اللهُ عَلَى سَيِّدِنَا وَمَوْلَانَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ"
              ro="wa Sallallahu 'ala Sayyidina wa Maulana Muhammadin wa 'ala aalihi wa sahbihi"
            />
            <InterlinearRow
              ar="عَدَدَ ذَرَّاتِ الْوُجُودِ وَعَدَدَ مَعْلُومَاتِ اللهِ"
              ro="'adada dharratil-wujoodi wa 'adada ma'loomatil-Lah,"
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ وَفِّقْنِي لِقِرَاءَتِهَا عَلَى الدَّوَامِ"
              ro="Allahumma waffiqni li-qira'atiha 'alad-dawam,"
            />
            <InterlinearRow
              ar="آمِينَ يَا رَبَّ الْعَالَمِينَ"
              ro="Ameen ya Rabbal 'Aalameen."
            />
          </div>
        </PageContainer>

        {/* ================= PAGE 38 (Book Page 38): HIZB 1 (MONDAY / PEER) ================= */}
        <PageContainer pageNum="38" headerTitle="يَوْمُ الاِثْنَيْنِ / پِير" headerRo="Yaum al-Ithnayn (Monday)">
          <div className="mx-auto text-center border-2 border-double border-amber-800/60 rounded-full py-1.5 px-8 mb-3 bg-amber-50/60 max-w-sm">
            <h2 className="font-arabic text-2xl font-bold text-emerald-900">پَہْلِی مَنْزِل بَرُوز پِير</h2>
            <p className="text-[10px] font-cinzel font-bold text-amber-900 tracking-wider">
              Pehli Manzil: Baroz Peer (Hizb 1 - Monday)
            </p>
          </div>

          <div className="border-b border-stone-800 pb-2 mb-2 text-center">
            <div className="font-arabic text-xl font-bold text-stone-950 dir-rtl">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيمِ</div>
            <div className="text-[11px] text-stone-600">Allah ke naam se shuru jo be-hadd meherban nihayat reham karne wala hai.</div>
          </div>

          <div className="flex-1 flex flex-col justify-around">
            <InterlinearRow
              ar="صَلَّى اللهُ عَلَى سَيِّدِنَا وَمَوْلَانَا مُحَمَّدٍ وَعَلَى آلِهِ"
              ro="Hamare Aaqa Syedna Muhammad ﷺ par, un ki aal par aur un ke ashab par Allah ki rehmatein"
            />
            <InterlinearRow
              ar="وَصَحْبِهِ وَسَلَّمَ"
              ro="aur salamati ho."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَأَزْوَاجِهِ وَذُرِّيَّتِهِ كَمَا"
              ro="Ae Allah! Syedna Muhammad ﷺ par aur un ki biwiyon par aur un ki aulad par rehmatein nazil farma jaisi rehmatein Tu ne"
            />
            <InterlinearRow
              ar="صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَبَارِكْ عَلَى مُحَمَّدٍ وَأَزْوَاجِهِ"
              ro="Hazrat Ibrahim (Alaihissalam) par nazil farmai theen, aur Syedna Muhammad ﷺ par aur un ki biwiyon par aur un ki aulad par"
            />
            <InterlinearRow
              ar="وَذُرِّيَّتِهِ كَمَا بَارَكْتَ عَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ"
              ro="barkatein nazil farma jaisi barkatein Tu ne Aal-e-Ibrahim (Alaihissalam) par nazil farmai theen, beshak Tu hi mustahiq-e-sana-o-buzurgi hai."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِهِ كَمَا صَلَّيْتَ عَلَى"
              ro="Ae Allah! Syedna Muhammad ﷺ par aur un ki aal par rehmatein nazil farma jaisi rehmatein Tu ne"
            />
            <InterlinearRow
              ar="إِبْرَاهِيمَ وَبَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا"
              ro="Hazrat Ibrahim (Alaihissalam) par nazil farmai theen, aur Syedna Muhammad ﷺ par aur Aal-e-Syedna Muhammad ﷺ par"
            />
          </div>
        </PageContainer>

        {/* ================= PAGE 39 (Book Page 39): HIZB 1 (MONDAY / PEER) ================= */}
        <PageContainer pageNum="39" headerTitle="يَوْمُ الاِثْنَيْنِ / پِير" headerRo="Yaum al-Ithnayn (Monday)">
          <div className="flex-1 flex flex-col justify-around pt-1">
            <InterlinearRow
              ar="بَارَكْتَ عَلَى آلِ إِبْرَاهِيمَ فِي الْعَالَمِينَ إِنَّكَ"
              ro="barkatein nazil farma jaisi barkatein Tu ne Aal-e-Ibrahim (Alaihissalam) par dunya jahan mein nazil farmai theen,"
            />
            <InterlinearRow
              ar="حَمِيدٌ مَجِيدٌ"
              ro="beshak Tu hi sazawār-e-hamd-o-buzurgi hai."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَآلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى"
              ro="Ae Allah! Syedna Muhammad ﷺ par aur Aal-e-Syedna Muhammad ﷺ par rehmatein nazil farma jaisi rehmatein Tu ne Hazrat Ibrahim (Alaihissalam)"
            />
            <InterlinearRow
              ar="إِبْرَاهِيمَ وَبَارِكْ عَلَى مُحَمَّدٍ وَآلِ مُحَمَّدٍ كَمَا بَارَكْتَ"
              ro="par nazil farmai theen, aur Syedna Muhammad ﷺ par aur Aal-e-Syedna Muhammad ﷺ par barkatein nazil farma jaisi barkatein Hazrat Ibrahim (Alaihissalam)"
            />
            <InterlinearRow
              ar="عَلَى إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ"
              ro="par nazil farmai theen, beshak Tu hi mustahiq-e-sata'ish-o-buzurgi hai."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ صَلِّ عَلَى مُحَمَّدٍ النَّبِيِّ الْأُمِّيِّ وَعَلَى آلِ مُحَمَّدٍ"
              ro="Ae Allah! Syedna Muhammad ﷺ Nabi-e-Ummi par aur Aal-e-Syedna Muhammad ﷺ par rehmatein nazil farma."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ صَلِّ عَلَى مُحَمَّدٍ عَبْدِكَ وَرَسُولِكَ"
              ro="Ae Allah! Syedna Muhammad ﷺ par rehmatein nazil farma jo Tere khaas bande aur Tere paighambar hain."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ"
              ro="Ae Allah! Syedna Muhammad ﷺ par aur Aal-e-Syedna Muhammad ﷺ par rehmatein nazil farma jaisi rehmatein Hazrat Ibrahim (Alaihissalam) par"
            />
            <InterlinearRow
              ar="عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ"
              ro="aur Aal-e-Ibrahim (Alaihissalam) par nazil farmai theen, beshak Tujh hi ko sana-o-buzurgi shayan hai."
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