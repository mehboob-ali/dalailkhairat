import React from 'react';

export default function Part5() {
  return (
    <div className="min-h-screen bg-stone-950 text-stone-900 font-sans p-2 sm:p-6 flex flex-col items-center">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,700&family=Cinzel:wght@600;700&family=Scheherazade+New:wght@600;700&display=swap');
        .font-arabic { font-family: 'Amiri', 'Scheherazade New', serif; }
        .font-cinzel { font-family: 'Cinzel', serif; }
        .dir-rtl { direction: rtl; }
      `}</style>

      <main className="w-full flex flex-col items-center gap-10">

        {/* ================= PAGE 40 ================= */}
        <PageContainer pageNum="40" headerTitle="يَوْمُ الاِثْنَيْنِ / پِير" headerRo="Yaum al-Ithnayn (Monday)">
          <div className="flex-1 flex flex-col justify-around">
            <InterlinearRow
              ar="اَللّٰهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ"
              ro="Ae Allah Syedna Muhammad ﷺ par aur aal-e-Syedna Muhammad ﷺ par barkatein nazil farma jaisi barkatein Hazrat Ibrahim Alaihissalam"
            />
            <InterlinearRow
              ar="عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ"
              ro="aur aal-e-Ibrahim Alaihissalam par nazil farmai theen, beshak Tu sazawaar-e-hamd-o-rif'at hai."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ وَتَرَحَّمْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا"
              ro="Aur ae Allah Syedna Muhammad ﷺ par aur aal-e-Syedna Muhammad ﷺ par shafqat farma jaisi"
            />
            <InterlinearRow
              ar="تَرَحَّمْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ"
              ro="shafqat Hazrat Ibrahim Alaihissalam aur aal-e-Ibrahim Alaihissalam par farmai thi,"
            />
            <InterlinearRow
              ar="حَمِيدٌ مَجِيدٌ"
              ro="beshak Tu hamd aur rif'at wala hai."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ وَتَحَنَّنْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا"
              ro="Ae Allah aur Syedna Muhammad ﷺ par aur aal-e-Syedna Muhammad ﷺ par lutf-o-karam farma"
            />
            <InterlinearRow
              ar="تَحَنَّنْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ"
              ro="jaisa lutf-o-karam Tu ne Hazrat Ibrahim Alaihissalam aur aal-e-Ibrahim Alaihissalam par farmaya tha,"
            />
            <InterlinearRow
              ar="حَمِيدٌ مَجِيدٌ"
              ro="beshak Tu hamd aur shaan wala hai."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ وَسَلِّمْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا"
              ro="Aur ae Allah Syedna Muhammad ﷺ par aur aal-e-Syedna Muhammad ﷺ par salamati bhej"
            />
          </div>
        </PageContainer>

        {/* ================= PAGE 41 ================= */}
        <PageContainer pageNum="41" headerTitle="يَوْمُ الاِثْنَيْنِ / پِير" headerRo="Yaum al-Ithnayn (Monday)">
          <div className="flex-1 flex flex-col justify-around">
            <InterlinearRow
              ar="سَلَّمْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ"
              ro="jaisi salamati Tu ne Hazrat Ibrahim Alaihissalam par aur aal-e-Ibrahim Alaihissalam par bheji thi,"
            />
            <InterlinearRow
              ar="حَمِيدٌ مَجِيدٌ"
              ro="beshak Tu hamd aur buzurgi ka mustahiq hai."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ وَارْحَمْ"
              ro="Ae Allah Syedna Muhammad ﷺ par aur aal-e-Syedna Muhammad ﷺ par rehmatein nazil farma aur Muhammad ﷺ par"
            />
            <InterlinearRow
              ar="مُحَمَّدًا وَآلَ مُحَمَّدٍ وَبَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ"
              ro="aur aal-e-Muhammad ﷺ par reham farma aur Muhammad ﷺ par aur aal-e-Muhammad ﷺ par barkatein nazil farma"
            />
            <InterlinearRow
              ar="كَمَا صَلَّيْتَ وَرَحِمْتَ وَبَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى"
              ro="jaisi rehmatein, reham aur barkatein Hazrat Ibrahim Alaihissalam par aur aal-e-Ibrahim Alaihissalam"
            />
            <InterlinearRow
              ar="آلِ إِبْرَاهِيمَ فِي الْعَالَمِينَ إِنَّكَ حَمِيدٌ مَجِيدٌ"
              ro="par tamaam jahanon mein nazil farmai theen, beshak Tujh hi ko sana-o-buzurgi shayan hai."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ صَلِّ عَلَى مُحَمَّدٍ النَّبِيِّ وَأَزْوَاجِهِ أُمَّهَاتِ"
              ro="Ae Allah Syedna Muhammad ﷺ par jo Tere nabi hain aur un ki biwiyon par jo momineen ki mayein hain"
            />
            <InterlinearRow
              ar="الْمُؤْمِنِينَ وَذُرِّيَّتِهِ وَأَهْلِ بَيْتِهِ كَمَا صَلَّيْتَ عَلَى"
              ro="aur un ki aulad par aur un ke ghar walon par rehmatein nazil farma jaisi rehmatein Tu ne Ibrahim Alaihissalam par"
            />
            <InterlinearRow
              ar="إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ"
              ro="nazil farmai theen, beshak Tu hi mustahiq-e-sana-o-buzurgi hai."
            />
          </div>
        </PageContainer>

        {/* ================= PAGE 42 ================= */}
        <PageContainer pageNum="42" headerTitle="يَوْمُ الاِثْنَيْنِ / پِير" headerRo="Yaum al-Ithnayn (Monday)">
          <div className="flex-1 flex flex-col justify-around">
            <InterlinearRow
              ar="اَللّٰهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ"
              ro="Ae Allah Syedna Muhammad ﷺ par aur aal-e-Muhammad ﷺ par barkatein nazil farma"
            />
            <InterlinearRow
              ar="كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ"
              ro="jaisi barkatein Tu ne aal-e-Ibrahim Alaihissalam par nazil farmai theen, beshak Tu hi mustahiq-e-sana-o-buzurgi hai."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ دَاحِيَ الْمَدْحُوَّاتِ وَبَارِئَ الْمَسْمُوكَاتِ وَجَبَّارَ"
              ro="Ae Allah ae zameen ke farsh ko bichhane wale aur oonche aasmanon ke banane wale aur quloob ko"
            />
            <InterlinearRow
              ar="الْقُلُوبِ عَلَى فِطْرَتِهَا شَقِيِّهَا وَسَعِيدِهَا اجْعَلْ"
              ro="un ki sarisht par majboor karne wale chahe woh badkaar hon ya nekokaar hon, apni sharaf wali rehmatein"
            />
            <InterlinearRow
              ar="شَرَائِفَ صَلَوَاتِكَ وَنَوَامِيَ بَرَكَاتِكَ وَرَأْفَةَ تَحَنُّنِكَ"
              ro="aur taraqqi-ameez barkatein aur kamaal-e-shafqat Syedna Muhammad ﷺ par nazil farma jo Tere bande aur"
            />
            <InterlinearRow
              ar="عَلَى مُحَمَّدٍ عَبْدِكَ وَرَسُولِكَ الْفَاتِحِ لِمَا أُغْلِقَ"
              ro="Tere paighambar hain, jin na'maton ka darwaza band tha un ke kholne wale hain"
            />
            <InterlinearRow
              ar="وَالْخَاتِمِ لِمَا سَبَقَ وَالْمُعْلِنِ الْحَقَّ بِالْحَقِّ وَالدَّامِغِ"
              ro="aur silsila-e-sabiqa ke khatam karne wale hain aur haqq ka bazari'a-e-haqq ailaan karne wale hain aur baatil"
            />
            <InterlinearRow
              ar="لِجَيْشَاتِ الْأَبَاطِيلِ كَمَا حُمِّلَ فَاضْطَلَعَ بِأَمْرِكَ"
              ro="ke lashkaron ke kuchalne wale hain, Tere hukm ki tameel mein jitna bhi baar un par dala gaya pas us ko"
            />
            <InterlinearRow
              ar="بِطَاعَتِكَ مُسْتَوْفِزًا فِي مَرْضَاتِكَ وَاعِيًا لِوَحْيِكَ"
              ro="quwwat ke sath utha liya, Teri khushnoodi mein musta'id aur Teri wahi ke hafiz"
            />
          </div>
        </PageContainer>

        {/* ================= PAGE 43 ================= */}
        <PageContainer pageNum="43" headerTitle="يَوْمُ الاِثْنَيْنِ / پِير" headerRo="Yaum al-Ithnayn (Monday)">
          <div className="flex-1 flex flex-col justify-around">
            <InterlinearRow
              ar="حَافِظًا لِعَهْدِكَ مَاضِيًا عَلَى نَفَاذِ أَمْرِكَ حَتَّى أَوْرَى"
              ro="aur Tere ehd-o-payman ke muhafiz aur Tere nifaz-e-hukm par aamil ban kar yahan tak keh us noor lene"
            />
            <InterlinearRow
              ar="قَبَسًا لِقَابِسٍ آلَاءُ اللهِ تَصِلُ بِأَهْلِهِ أَسْبَابَهُ بِهِ"
              ro="wale ke liye mash'al sulga di jis ki qabiliyyat wale ko afzaal-e-Ilahiyyah us ke asbaab tak pahuncha dete hain,"
            />
            <InterlinearRow
              ar="هُدِيَتِ الْقُلُوبُ بَعْدَ خَوْضَاتِ الْفِتَنِ وَالْإِثْمِ"
              ro="un ke zariye dilon ko fitnon aur gunahon mein doob jaane ke baad hidayat naseeb hui aur"
            />
            <InterlinearRow
              ar="وَأَبْهَجَ مُوْضِحَاتِ الْأَعْلَامِ وَنَائِرَاتِ الْأَحْكَامِ"
              ro="us ne wazeh ailaanaat aur chamakte hue ahkaam aur anwaar-e-Islam ko khush-manzar bana diya, pas"
            />
            <InterlinearRow
              ar="وَمُنِيرَاتِ الْإِسْلَامِ فَهُوَ أَمِينُكَ الْمَأْمُونُ وَخَازِنُ"
              ro="woh Tere qabil-e-itminan ameen hain aur Tere ilm-e-mastoor ke khazanchi hain aur baroz-e-jaza"
            />
            <InterlinearRow
              ar="عِلْمِكَ الْمَخْزُونِ وَشَهِيدُكَ يَوْمَ الدِّينِ وَبَعِيثُكَ"
              ro="Tere gawah hain aur Teri na'mat bana kar bheje hue hain aur Tere barhaqq rasool hain,"
            />
            <InterlinearRow
              ar="نِعْمَةً وَرَسُولُكَ بِالْحَقِّ رَحْمَةً اَللَّهُمَّ افْسَحْ لَهُ فِي"
              ro="mujassam rehmat hain, ae Allah un ko apni bihisht mein nihayat wasee' jagah ata farma"
            />
            <InterlinearRow
              ar="عَدْنِكَ وَاجْزِهِ مُضَاعَفَاتِ الْخَيْرِ مِنْ فَضْلِكَ"
              ro="aur un ko apne fazl se ad'aaf-e-muda'af behtareen sila ata farma jo un ke liye mubarak hon,"
            />
            <InterlinearRow
              ar="مُهَنَّآتٍ لَهُ غَيْرَ مُكَدَّرَاتٍ مِنْ فَوْزِ ثَوَابِكَ الْمَحْلُولِ"
              ro="jis mein naam ko bhi kudoorat na ho ya'ni apne sar-ba-mohar thawab aur mukarrar ata-e-katheer"
            />
          </div>
        </PageContainer>

        {/* ================= PAGE 44 ================= */}
        <PageContainer pageNum="44" headerTitle="يَوْمُ الاِثْنَيْنِ / پِير" headerRo="Yaum al-Ithnayn (Monday)">
          <div className="flex-1 flex flex-col justify-around">
            <InterlinearRow
              ar="وَجَزِيلِ عَطَائِكَ الْمَعْلُولِ اَللَّهُمَّ أَعْلِ عَلَى بِنَاءِ"
              ro="se mustafeed farma, ae Allah sab logon ki ta'meer se un ki ta'meer ko"
            />
            <InterlinearRow
              ar="النَّاسِ بِنَاءَهُ وَأَكْرِمْ مَثْوَاهُ لَدَيْكَ وَنُزُلَهُ وَأَتْمِمْ لَهُ"
              ro="buland farma aur un ki apne paas qiyamgah aur mehmani ko nafees bana aur un ka"
            />
            <InterlinearRow
              ar="نُورَهُ وَاجْزِهِ مِنِ ابْتِعَاثِكَ لَهُ مَقْبُولَ الشَّهَادَةِ"
              ro="noor kaamil farma aur un ko baroz-e-qiyamat yeh sila de keh un ko maqbool"
            />
            <InterlinearRow
              ar="وَمَرْضِيَّ الْمَقَالَةِ ذَا مَنْطِقٍ عَدْلٍ وَخُطَّةٍ فَصْلٍ"
              ro="gawahi wala aur pasandeeda qawl wala aur munsifana guftaar wala aur faisla-kun khaslat"
            />
            <InterlinearRow
              ar="وَبُرْهَانٍ عَظِيمٍ"
              ro="aur zabardast daleel wala bana kar utha."
            />
            <InterlinearRow
              ar="إِنَّ اللهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ ۚ يَا أَيُّهَا الَّذِينَ"
              ro="(Tu farmata hai) beshak Allah aur Us ke farishte is Nabi par salat bhejte hain,"
            />
            <InterlinearRow
              ar="آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا"
              ro="ae iman walo tum bhi un par khoob salat-o-salam bhejo."
            />
            <InterlinearRow
              ar="لَبَّيْكَ اللَّهُمَّ رَبِّي وَسَعْدَيْكَ صَلَوَاتُ اللهِ الْبَرِّ"
              ro="(Lihaza main tameel ke liye) hazir hoon ae Allah, kaamil kamyabiyan Teri taraf se hain, be-shumar rehmatein hon"
            />
            <InterlinearRow
              ar="الرَّحِيمِ وَالْمَلَائِكَةِ الْمُقَرَّبِينَ وَالنَّبِيِّينَ"
              ro="Allah ki taraf se jo mohsin-o-meherban hai aur muqarrab farishton ki taraf se aur nabiyon ki taraf se"
            />
          </div>
        </PageContainer>

        {/* ================= PAGE 45 ================= */}
        <PageContainer pageNum="45" headerTitle="يَوْمُ الاِثْنَيْنِ / پِير" headerRo="Yaum al-Ithnayn (Monday)">
          <div className="flex-1 flex flex-col justify-around">
            <InterlinearRow
              ar="وَالصِّدِّيقِينَ وَالشُّهَدَاءِ وَالصَّالِحِينَ وَمَا سَبَّحَ لَكَ"
              ro="aur siddeeqeen ki taraf se aur shuhada-o-saliheen ki taraf se aur har us cheez ki taraf se"
            />
            <InterlinearRow
              ar="مِنْ شَيْءٍ يَا رَبَّ الْعَالَمِينَ عَلَى سَيِّدِنَا مُحَمَّدِ بْنِ"
              ro="jo Teri tasbeeh padhti hai, ae Parwardigaar-e-Aalam Syedna Muhammad ﷺ bin Abdullah par"
            />
            <InterlinearRow
              ar="عَبْدِ اللهِ خَاتَمِ النَّبِيِّينَ وَسَيِّدِ الْمُرْسَلِينَ وَإِمَامِ"
              ro="jo nabiyon ke silsile ko khatam karne wale aur paighambaron ke sardar aur parhezgaron ke"
            />
            <InterlinearRow
              ar="الْمُتَّقِينَ وَرَسُولِ رَبِّ الْعَالَمِينَ الشَّاهِدِ الْبَشِيرِ"
              ro="peshwa aur Parwardigaar-e-Aalam ke rasool hain, gawah hain, basharat dene wale hain,"
            />
            <InterlinearRow
              ar="الدَّاعِي إِلَيْكَ بِإِذْنِكَ السِّرَاجِ الْمُنِيرِ وَعَلَيْهِ"
              ro="Teri ijazat se Teri taraf bulane wale hain, roshan chiragh hain aur"
            />
            <InterlinearRow
              ar="السَّلَامُ اَللَّهُمَّ اجْعَلْ صَلَوَاتِكَ وَبَرَكَاتِكَ"
              ro="un par salam ho! Ae Allah apni rehmatein aur barkatein aur inyatein paighambaron ke sardar,"
            />
            <InterlinearRow
              ar="وَرَحْمَتَكَ عَلَى سَيِّدِ الْمُرْسَلِينَ وَإِمَامِ الْمُتَّقِينَ"
              ro="parhezgaron ke peshwa aur Khatam-ul-Anbiya Syedna Muhammad ﷺ par nazil farma,"
            />
            <InterlinearRow
              ar="وَخَاتَمِ النَّبِيِّينَ مُحَمَّدٍ عَبْدِكَ وَرَسُولِكَ إِمَامِ"
              ro="jo Tere bande aur paighambar hain, har kaar-e-khair ke imam aur har khoobi ke sardar,"
            />
            <InterlinearRow
              ar="الْخَيْرِ وَقَائِدِ الْخَيْرِ وَرَسُولِ الرَّحْمَةِ اَللَّهُمَّ ابْعَثْهُ"
              ro="aur rehmat wale rasool hain, Ilahi un ko us Maqam-e-Mahmood mein pahuncha"
            />
          </div>
        </PageContainer>

        {/* ================= PAGE 46 ================= */}
        <PageContainer pageNum="46" headerTitle="يَوْمُ الاِثْنَيْنِ / پِير" headerRo="Yaum al-Ithnayn (Monday)">
          <div className="flex-1 flex flex-col justify-around">
            <InterlinearRow
              ar="مَقَامًا مَحْمُودًا يَغْبِطُهُ فِيهِ الْأَوَّلُونَ وَالْآخِرُونَ"
              ro="jis ke muta'alliq sab agle aur pichhle un par rashk karein."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ"
              ro="Ae Allah Syedna Muhammad ﷺ par aur aal-e-Syedna Muhammad ﷺ par rehmat nazil farma jaisi rehmat Tu ne"
            />
            <InterlinearRow
              ar="عَلَى إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ اَللَّهُمَّ بَارِكْ عَلَى"
              ro="Hazrat Ibrahim Alaihissalam par nazil farmai thi, beshak Tu sazawaar-e-hamd-o-zeeshan hai, Ilahi Syedna Muhammad ﷺ par"
            />
            <InterlinearRow
              ar="مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ"
              ro="aur aal-e-Syedna Muhammad ﷺ par barkat nazil farma jaisi barkat Tu ne Hazrat Ibrahim Alaihissalam par nazil"
            />
            <InterlinearRow
              ar="إِنَّكَ حَمِيدٌ مَجِيدٌ"
              ro="farmai thi, beshak Tu mustahiq-e-hamd-o-zeeshan hai."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِهِ وَأَصْحَابِهِ وَأَوْلَادِهِ"
              ro="Ilahi Syedna Muhammad ﷺ par aur un ki aal-o-ashab aur un ki aulad-o-azwaaj aur"
            />
            <InterlinearRow
              ar="وَأَزْوَاجِهِ وَذُرِّيَّتِهِ وَأَهْلِ بَيْتِهِ وَأَصْهَارِهِ وَأَنْصَارِهِ"
              ro="un ki zurriyyat-o-ahl-e-bait aur un ke sasraliyon aur ansaar aur un ke pairawon"
            />
            <InterlinearRow
              ar="وَأَشْيَاعِهِ وَمُحِبِّيهِ وَأُمَّتِهِ وَعَلَيْنَا مَعَهُمْ أَجْمَعِينَ"
              ro="aur muhabbat rakhne walon aur un ki ummat par aur un ke sath hum par rehmat nazil farma,"
            />
            <InterlinearRow
              ar="يَا أَرْحَمَ الرَّاحِمِينَ"
              ro="ae Arham-ur-Rahimeen."
            />
          </div>
        </PageContainer>

        {/* ================= PAGE 47 ================= */}
        <PageContainer pageNum="47" headerTitle="يَوْمُ الاِثْنَيْنِ / پِير" headerRo="Yaum al-Ithnayn (Monday)">
          <div className="flex-1 flex flex-col justify-around">
            <InterlinearRow
              ar="اَللّٰهُمَّ صَلِّ عَلَى مُحَمَّدٍ عَدَدَ مَنْ صَلَّى عَلَيْهِ"
              ro="Ilahi Syedna Muhammad ﷺ par un par durood bhejne walon ke baqadr rehmat nazil farma,"
            />
            <InterlinearRow
              ar="وَصَلِّ عَلَى مُحَمَّدٍ عَدَدَ مَنْ لَمْ يُصَلِّ عَلَيْهِ"
              ro="aur un par rehmat nazil farma un sab ke baqadr jinhon ne un par durood nahi bheja,"
            />
            <InterlinearRow
              ar="وَصَلِّ عَلَى مُحَمَّدٍ كَمَا أَمَرْتَنَا بِالصَّلَاةِ عَلَيْهِ"
              ro="aur Syedna Muhammad ﷺ par rehmat nazil farma jaise Tu ne un par durood bhejne ka hamein hukm farmaya hai,"
            />
            <InterlinearRow
              ar="وَصَلِّ عَلَى مُحَمَّدٍ كَمَا تُحِبُّ أَنْ يُصَلَّى عَلَيْهِ"
              ro="aur Syedna Muhammad ﷺ par aise rehmat nazil farma jaise Tu un par rehmat ka bheja jaana pasand karta hai."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا أَمَرْتَنَا"
              ro="Ilahi Syedna Muhammad ﷺ par aur aal-e-Syedna Muhammad ﷺ par itni rehmat nazil farma jitna keh Tu ne hamein hukm farmaya"
            />
            <InterlinearRow
              ar="أَنْ نُصَلِّيَ عَلَيْهِ"
              ro="hai keh Aap par durood bhejein."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا هُوَ أَهْلُهُ"
              ro="Ilahi Syedna Muhammad ﷺ par aur aal-e-Syedna Muhammad ﷺ par rehmatein nazil farma jis rehmat ke woh laaiq hain."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا تُحِبُّ"
              ro="Ilahi Syedna Muhammad ﷺ par aur aal-e-Syedna Muhammad ﷺ par itni rehmatein nazil farma jitna Tujh ko un ke liye"
            />
            <InterlinearRow
              ar="وَتَرْضَاهُ لَهُ"
              ro="mehboob aur pasand aaye."
            />
          </div>
        </PageContainer>

        {/* ================= PAGE 48 ================= */}
        <PageContainer pageNum="48" headerTitle="يَوْمُ الاِثْنَيْنِ / پِير" headerRo="Yaum al-Ithnayn (Monday)">
          <div className="flex-1 flex flex-col justify-around">
            <InterlinearRow
              ar="اَللّٰهُمَّ يَا رَبَّ مُحَمَّدٍ وَآلِ مُحَمَّدٍ صَلِّ عَلَى مُحَمَّدٍ وَآلِ"
              ro="Ae Allah ae Syedna Muhammad ﷺ ke aur aal-e-Syedna Muhammad ﷺ ke Rab, Syedna Muhammad ﷺ par aur"
            />
            <InterlinearRow
              ar="مُحَمَّدٍ وَأَعْطِ مُحَمَّدًا الدَّرَجَةَ وَ الْوَسِيلَةَ فِي الْجَنَّةِ"
              ro="aal-e-Syedna Muhammad ﷺ par rehmatein nazil farma aur Syedna Muhammad ﷺ ko darja aur jannat mein maqam-e-waseela ata farma."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ يَا رَبَّ مُحَمَّدٍ وَآلِ مُحَمَّدٍ اجْزِ مُحَمَّدًا صَلَّى اللهُ"
              ro="Ae Allah ae Syedna Muhammad ﷺ aur aal-e-Syedna Muhammad ﷺ ke Rab, Syedna Muhammad ﷺ ko woh sila ata farma"
            />
            <InterlinearRow
              ar="عَلَيْهِ وَسَلَّمَ مَا هُوَ أَهْلُهُ"
              ro="jis ke woh laaiq hain."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ وَعَلَى"
              ro="Ilahi Syedna Muhammad ﷺ par aur aal-e-Syedna Muhammad ﷺ par aur un ke ahl-e-bait par"
            />
            <InterlinearRow
              ar="أَهْلِ بَيْتِهِ"
              ro="rehmatein nazil farma."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ حَتَّى لَا يَبْقَى"
              ro="Ilahi Syedna Muhammad ﷺ par aur aal-e-Syedna Muhammad ﷺ par rehmatein nazil farma yahan tak keh rehmat mein se"
            />
            <InterlinearRow
              ar="مِنَ الصَّلَاةِ شَيْءٌ وَارْحَمْ مُحَمَّدًا وَآلَ مُحَمَّدٍ حَتَّى"
              ro="kuch na bache aur Syedna Muhammad ﷺ par aur aal-e-Syedna Muhammad ﷺ par reham farma yahan tak keh reham mein se kuch"
            />
            <InterlinearRow
              ar="لَا يَبْقَى مِنَ الرَّحْمَةِ شَيْءٌ وَبَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ"
              ro="baqi na rahe aur Syedna Muhammad ﷺ par aur aal-e-Syedna Muhammad ﷺ par barkatein nazil farma yahan tak keh"
            />
          </div>
        </PageContainer>

        {/* ================= PAGE 49 ================= */}
        <PageContainer pageNum="49" headerTitle="يَوْمُ الاِثْنَيْنِ / پِير" headerRo="Yaum al-Ithnayn (Monday)">
          <div className="flex-1 flex flex-col justify-around">
            <InterlinearRow
              ar="مُحَمَّدٍ حَتَّى لَا يَبْقَى مِنَ الْبَرَكَةِ شَيْءٌ وَسَلِّمْ عَلَى"
              ro="barkat mein se kuch baqi na rahe aur Syedna Muhammad ﷺ par aur aal-e-Syedna Muhammad ﷺ par"
            />
            <InterlinearRow
              ar="مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ حَتَّى لَا يَبْقَى مِنَ السَّلَامِ شَيْءٌ"
              ro="salam bhej yahan tak keh salam mein se kuch baqi na rahe."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ صَلِّ عَلَى مُحَمَّدٍ فِي الْأَوَّلِينَ وَصَلِّ عَلَى مُحَمَّدٍ"
              ro="Ilahi Syedna Muhammad ﷺ par rehmatein nazil farma pehle logon mein aur Syedna Muhammad ﷺ par rehmatein nazil farma"
            />
            <InterlinearRow
              ar="فِي الْآخِرِينَ وَصَلِّ عَلَى مُحَمَّدٍ فِي النَّبِيِّينَ وَصَلِّ عَلَى"
              ro="pichhle logon mein aur Syedna Muhammad ﷺ par rehmatein nazil farma nabiyon mein aur Syedna Muhammad ﷺ par rehmatein nazil farma"
            />
            <InterlinearRow
              ar="مُحَمَّدٍ فِي الْمُرْسَلِينَ وَصَلِّ عَلَى مُحَمَّدٍ فِي الْمَلَإِ"
              ro="rehmatein nazil farma paighambaron mein aur Syedna Muhammad ﷺ par rehmatein nazil farma"
            />
            <InterlinearRow
              ar="الْأَعْلَى إِلَى يَوْمِ الدِّينِ"
              ro="mala-e-aala mein ta roz-e-jaza."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ أَعْطِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ وَالشَّرَفَ"
              ro="Ilahi Syedna Muhammad ﷺ ko waseela aur fazeelat aur sharaf aur bara"
            />
            <InterlinearRow
              ar="وَالدَّرَجَةَ الْكَبِيرَةَ"
              ro="darja ata farma."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ إِنِّي آمَنْتُ بِمُحَمَّدٍ وَلَمْ أَرَهُ فَلَا تَحْرِمْنِي فِي"
              ro="Ae Allah main Syedna Muhammad ﷺ par iman laya aur main ne un ko dekha nahi lihaza mujhe jannat mein"
            />
          </div>
        </PageContainer>

      </main>
    </div>
  );
}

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