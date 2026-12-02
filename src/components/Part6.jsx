import React from 'react';

export default function Part6() {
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

        {/* ================= PAGE 50 (Book Page 50): HIZB 1 (MONDAY) ================= */}
        <PageContainer pageNum="50" headerTitle="يَوْمُ الاِثْنَيْنِ / پِير" headerRo="Yaum al-Ithnayn (Monday)">
          <div className="flex-1 flex flex-col justify-around">
            <InterlinearRow
              ar="الْجِنَانِ رُؤْيَتَهُ وَارْزُقْنِي صُحْبَتَهُ وَتَوَفَّنِي عَلَى مِلَّتِهِ"
              ro="al-jinani ru'yatahu warzuqnee suhbatahu wa tawaffani 'ala millatihi"
            />
            <InterlinearRow
              ar="وَاسْقِنِي مِنْ حَوْضِهِ مَشْرَبًا رَوِيًّا سَائِغًا هَنِيئًا"
              ro="wasqinee min hawdihi mashraban rawiyyan sa'ighan hanee'an"
            />
            <InterlinearRow
              ar="لَا أَظْمَأُ بَعْدَهُ أَبَدًا إِنَّكَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ"
              ro="la azma'u ba'dahu abadan, innaka 'ala kulli shay'in qadeer."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ أَبْلِغْ رُوحَ مُحَمَّدٍ مِنِّي تَحِيَّةً وَسَلَامًا"
              ro="Allahumma abligh rooha Muhammadim-minnee tahiyyatan wa salama."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ وَكَمَا آمَنْتُ بِهِ وَلَمْ أَرَهُ فَلَا تَحْرِمْنِي فِي"
              ro="Allahumma wa kama aamantu bihi wa lam arahu fala tahrimnee fee"
            />
            <InterlinearRow
              ar="الْجِنَانِ رُؤْيَتَهُ"
              ro="al-jinani ru'yatah."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ تَقَبَّلْ شَفَاعَةَ مُحَمَّدٍ الْكُبْرَى وَارْفَعْ"
              ro="Allahumma taqabbal shafa'ata Muhammadinil-kubra warfa'"
            />
            <InterlinearRow
              ar="دَرَجَتَهُ الْعُلْيَا وَآتِهِ سُؤْلَهُ فِي الْآخِرَةِ وَالْأُولَى كَمَا"
              ro="darajatahūl-'ulya wa aatihi su'lahu fil-akhirati wal-oola kama"
            />
            <InterlinearRow
              ar="آتَيْتَ سَيِّدَنَا إِبْرَاهِيمَ وَسَيِّدَنَا مُوسَى"
              ro="aatayta Sayyidana Ibraheema wa Sayyidana Moosa."
            />
          </div>
        </PageContainer>

        {/* ================= PAGE 51 (Book Page 51): HIZB 1 (MONDAY) ================= */}
        <PageContainer pageNum="51" headerTitle="يَوْمُ الاِثْنَيْنِ / پِير" headerRo="Yaum al-Ithnayn (Monday)">
          <div className="flex-1 flex flex-col justify-around">
            <InterlinearRow
              ar="اَللّٰهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ"
              ro="Allahumma salli 'ala Muhammadin wa 'ala aali Muhammadin kama sallayta"
            />
            <InterlinearRow
              ar="عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ وَ بَارِكْ عَلَى مُحَمَّدٍ"
              ro="'ala Ibraheema wa 'ala aali Ibraheema, wa barik 'ala Muhammadin"
            />
            <InterlinearRow
              ar="وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ"
              ro="wa 'ala aali Muhammadin kama barakta 'ala Ibraheema wa 'ala aali"
            />
            <InterlinearRow
              ar="إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ"
              ro="Ibraheema innaka Hameedun Majeed."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ صَلِّ وَ سَلِّمْ وَ بَارِكْ عَلَى سَيِّدِنَا مُحَمَّدٍ نَّبِيِّكَ"
              ro="Allahumma salli wa sallim wa barik 'ala Sayyidina Muhammadinin-nabiyyika"
            />
            <InterlinearRow
              ar="وَرَسُولِكَ وَسَيِّدِنَا إِبْرَاهِيمَ خَلِيلِكَ وَصَفِيِّكَ"
              ro="wa rasoolika wa Sayyidina Ibraheema khaleelika wa safeeyika"
            />
            <InterlinearRow
              ar="وَسَيِّدِنَا مُوسَى كَلِيمِكَ وَنَجِيِّكَ وَسَيِّدِنَا عِيسَى"
              ro="wa Sayyidina Moosa kaleemika wa najeeyika wa Sayyidina 'Isa"
            />
            <InterlinearRow
              ar="رُوحِكَ وَكَلِمَتِكَ وَعَلَى جَمِيعِ مَلَائِكَتِكَ وَرُسُلِكَ"
              ro="roohika wa kalimatika wa 'ala jamee'i mala'ikatika wa rusulika"
            />
            <InterlinearRow
              ar="وَأَنْبِيَائِكَ وَخِيَرَتِكَ مِنْ خَلْقِكَ وَأَصْفِيَائِكَ"
              ro="wa anbiya'ika wa khiyaratika min khalqika wa asfiya'ika"
            />
          </div>
        </PageContainer>

        {/* ================= PAGE 52 (Book Page 52): HIZB 1 (MONDAY) ================= */}
        <PageContainer pageNum="52" headerTitle="يَوْمُ الاِثْنَيْنِ / پِير" headerRo="Yaum al-Ithnayn (Monday)">
          <div className="flex-1 flex flex-col justify-around">
            <InterlinearRow
              ar="وَخَاصَّتِكَ وَأَوْلِيَائِكَ مِنْ أَهْلِ أَرْضِكَ وَسَمَائِكَ"
              ro="wa khassatika wa awliya'ika min ahli ardika wa sama'ika."
            />
            <InterlinearRow
              ar="وَصَلَّى اللهُ عَلَى سَيِّدِنَا مُحَمَّدٍ عَدَدَ خَلْقِهِ وَرِضَى نَفْسِهِ"
              ro="Wa Sallallahu 'ala Sayyidina Muhammadin 'adada khalqihi wa rida nafsihi"
            />
            <InterlinearRow
              ar="وَزِنَةَ عَرْشِهِ وَمِدَادَ كَلِمَاتِهِ وَكَمَا هُوَ أَهْلُهُ وَكُلَّمَا"
              ro="wa zinata 'arshihi wa midada kalimatihi wa kama huwa ahluhu wa kullama"
            />
            <InterlinearRow
              ar="ذَكَرَهُ الذَّاكِرُونَ وَغَفَلَ عَنْ ذِكْرِهِ الْغَافِلُونَ"
              ro="dhakarahudh-dhakiroona wa ghafala 'an dhikrihil-ghafiloon."
            />
            <InterlinearRow
              ar="وَعَلَى أَهْلِ بَيْتِهِ وَعِتْرَتِهِ الطَّاهِرِينَ وَسَلَّمَ تَسْلِيمًا"
              ro="Wa 'ala ahli baytihi wa 'itratihit-tahireena wa sallama tasleema."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى أَزْوَاجِهِ وَذُرِّيَّتِهِ وَعَلَى"
              ro="Allahumma salli 'ala Muhammadin wa 'ala azwajihi wa dhurriyyatihi wa 'ala"
            />
            <InterlinearRow
              ar="جَمِيعِ النَّبِيِّينَ وَالْمُرْسَلِينَ وَالْمَلَائِكَةِ"
              ro="jamee'in-nabiyyeena wal-mursaleena wal-mala'ikati"
            />
            <InterlinearRow
              ar="وَالْمُقَرَّبِينَ وَجَمِيعِ عِبَادِ اللهِ الصَّالِحِينَ عَدَدَ مَا"
              ro="wal-muqarrabeena wa jamee'i 'ibadil-Lahis-saliheena 'adada ma"
            />
            <InterlinearRow
              ar="أَمْطَرَتِ السَّمَاءُ مُنْذُ بَنَيْتَهَا وَصَلِّ عَلَى مُحَمَّدٍ عَدَدَ"
              ro="amtaratis-sama'u mundhu banaytaha, wa salli 'ala Muhammadin 'adada"
            />
          </div>
        </PageContainer>

        {/* ================= PAGE 53 (Book Page 53): HIZB 1 (MONDAY) ================= */}
        <PageContainer pageNum="53" headerTitle="يَوْمُ الاِثْنَيْنِ / پِير" headerRo="Yaum al-Ithnayn (Monday)">
          <div className="flex-1 flex flex-col justify-around">
            <InterlinearRow
              ar="مَا أَنْبَتَتِ الْأَرْضُ مُنْذُ دَحَوْتَهَا وَصَلِّ عَلَى مُحَمَّدٍ"
              ro="ma anbatatil-ardu mundhu dahawtaha, wa salli 'ala Muhammadin"
            />
            <InterlinearRow
              ar="عَدَدَ النُّجُومِ فِي السَّمَاءِ فَإِنَّكَ أَحْصَيْتَهَا وَصَلِّ عَلَى"
              ro="'adadan-nujoomi fis-sama'i fa'innaka ahsaytaha, wa salli 'ala"
            />
            <InterlinearRow
              ar="مُحَمَّدٍ عَدَدَ مَا تَنَفَّسَتِ الْأَرْوَاحُ مُنْذُ خَلَقْتَهَا"
              ro="Muhammadin 'adada ma tanaffasatil-arwahu mundhu khalaqtaha,"
            />
            <InterlinearRow
              ar="وَصَلِّ عَلَى مُحَمَّدٍ عَدَدَ مَا خَلَقْتَ وَمَا تَخْلُقُ وَمَا"
              ro="wa salli 'ala Muhammadin 'adada ma khalaqta wa ma takhluqu wa ma"
            />
            <InterlinearRow
              ar="أَحَاطَ بِهِ عِلْمُكَ وَأَضْعَافَ ذٰلِكَ اَللَّهُمَّ صَلِّ عَلَيْهِمْ"
              ro="ahata bihi 'ilmuka wa ad'afa dhalik. Allahumma salli 'alayhim"
            />
            <InterlinearRow
              ar="عَدَدَ خَلْقِكَ وَ رِضَاءَ نَفْسِكَ وَزِنَةَ عَرْشِكَ وَمِدَادَ"
              ro="'adada khalqika wa rida'a nafsika wa zinata 'arshika wa midada"
            />
            <InterlinearRow
              ar="كَلِمَاتِكَ وَمَبْلَغَ عِلْمِكَ وَ آيَاتِكَ اَللَّهُمَّ صَلِّ عَلَيْهِمْ"
              ro="kalimatika wa mablagha 'ilmika wa aayatika. Allahumma salli 'alayhim"
            />
            <InterlinearRow
              ar="صَلَاةً تَفُوقُ وَتَفْضُلُ صَلَاةَ الْمُصَلِّينَ عَلَيْهِمْ مِّنَ"
              ro="salatan tafooqu wa tafdulu salatal-musalleena 'alayhim minal-"
            />
            <InterlinearRow
              ar="الْخَلْقِ أَجْمَعِينَ كَفَضْلِكَ عَلَى جَمِيعِ خَلْقِكَ"
              ro="khalqi ajma'eena kafadlika 'ala jamee'i khalqik."
            />
          </div>
        </PageContainer>

        {/* ================= PAGE 54 (Book Page 54): HIZB 1 (MONDAY) ================= */}
        <PageContainer pageNum="54" headerTitle="يَوْمُ الاِثْنَيْنِ / پِير" headerRo="Yaum al-Ithnayn (Monday)">
          <div className="flex-1 flex flex-col justify-around">
            <InterlinearRow
              ar="اَللّٰهُمَّ صَلِّ عَلَيْهِمْ صَلَاةً دَائِمَةً مُّسْتَمِرَّةَ الدَّوَامِ"
              ro="Allahumma salli 'alayhim salatan da'imatam-mustamirratad-dawami"
            />
            <InterlinearRow
              ar="عَلَى مَرِّ اللَّيَالِي وَالْأَيَّامِ مُتَّصِلَةَ الدَّوَامِ لَا انْقِضَاءَ لَهَا"
              ro="'ala marril-layali wal-ayyami muttasilatad-dawami lan-qida'a laha"
            />
            <InterlinearRow
              ar="وَلَا انْصِرَامَ عَلَى مَرِّ اللَّيَالِي وَالْأَيَّامِ عَدَدَ"
              ro="walan-sirama 'ala marril-layali wal-ayyami 'adada"
            />
            <InterlinearRow
              ar="كُلِّ وَابِلٍ وَطَلٍّ"
              ro="kulli wabilin wa tall."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ صَلِّ عَلَى مُحَمَّدٍ نَّبِيِّكَ وَإِبْرَاهِيمَ خَلِيلِكَ"
              ro="Allahumma salli 'ala Muhammadinin-nabiyyika wa Ibraheema khaleelika"
            />
            <InterlinearRow
              ar="وَعَلَى جَمِيعِ أَنْبِيَائِكَ وَأَصْفِيَائِكَ مِنْ أَهْلِ أَرْضِكَ"
              ro="wa 'ala jamee'i anbiya'ika wa asfiya'ika min ahli ardika"
            />
            <InterlinearRow
              ar="وَسَمَائِكَ عَدَدَ خَلْقِكَ وَرِضَاءَ نَفْسِكَ وَزِنَةَ عَرْشِكَ"
              ro="wa sama'ika 'adada khalqika wa rida'a nafsika wa zinata 'arshika"
            />
            <InterlinearRow
              ar="وَمِدَادَ كَلِمَاتِكَ وَمُنْتَهَى عِلْمِكَ وَزِنَةَ جَمِيعِ"
              ro="wa midada kalimatika wa muntaha 'ilmika wa zinata jamee'i"
            />
            <InterlinearRow
              ar="مَخْلُوقَاتِكَ صَلَاةً مُّكَرَّرَةً أَبَدًا عَدَدَ مَا أَحْصَى عِلْمُكَ"
              ro="makhlooqatika salatam-mukararratan abadan 'adada ma ahsa 'ilmuk."
            />
          </div>
        </PageContainer>

        {/* ================= PAGE 55 (Book Page 55): HIZB 1 (MONDAY) ================= */}
        <PageContainer pageNum="55" headerTitle="يَوْمُ الاِثْنَيْنِ / پِير" headerRo="Yaum al-Ithnayn (Monday)">
          <div className="flex-1 flex flex-col justify-around">
            <InterlinearRow
              ar="وَمِلْءَ مَا أَحْصَى عِلْمُكَ وَأَضْعَافَ مَا أَحْصَى عِلْمُكَ"
              ro="Wa mil'a ma ahsa 'ilmuka wa ad'afa ma ahsa 'ilmuka"
            />
            <InterlinearRow
              ar="صَلَاةً تَزِيدُ وَتَفُوقُ وَتَفْضُلُ صَلَاةَ الْمُصَلِّينَ"
              ro="salatan tazeedu wa tafooqu wa tafdulu salatal-musalleena"
            />
            <InterlinearRow
              ar="عَلَيْهِمْ مِّنَ الْخَلْقِ أَجْمَعِينَ كَفَضْلِكَ عَلَى"
              ro="'alayhim minal-khalqi ajma'eena kafadlika 'ala"
            />
            <InterlinearRow
              ar="جَمِيعِ خَلْقِكَ"
              ro="jamee'i khalqik."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ اجْعَلْنِي مِمَّنْ لَزِمَ مِلَّةَ نَبِيِّكَ سَيِّدِنَا مُحَمَّدٍ"
              ro="Allahummaj'alnee mimman lazima millata nabiyyika Sayyidina Muhammadin"
            />
            <InterlinearRow
              ar="صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ وَعَظَّمَ حُرْمَتَهُ وَأَعَزَّ كَلِمَتَهُ"
              ro="Sallallahu 'Alayhi Wa Sallama wa 'azzama hurmatahu wa a'azza kalimatahu"
            />
            <InterlinearRow
              ar="وَحَفِظَ عَهْدَهُ وَذِمَّتَهُ وَنَصَرَ حِزْبَهُ وَدَعْوَتَهُ وَكَثَّرَ"
              ro="wa hafiza 'ahdahu wa dhimmatahu wa nasara hizbahu wa da'watahu wa kath-thara"
            />
            <InterlinearRow
              ar="تَابِعِيهِ وَفِرْقَتَهُ وَوَافَى زُمْرَتَهُ وَلَمْ يُخَالِفْ"
              ro="tabi'eehi wa firqatahu wa wafa zumratahu wa lam yukhalif"
            />
            <InterlinearRow
              ar="سَبِيلَهُ وَسُنَّتَهُ"
              ro="sabeelahu wa sunnatah."
            />
          </div>
        </PageContainer>

        {/* ================= PAGE 56 (Book Page 56): HIZB 1 (MONDAY) ================= */}
        <PageContainer pageNum="56" headerTitle="يَوْمُ الاِثْنَيْنِ / پِير" headerRo="Yaum al-Ithnayn (Monday)">
          <div className="flex-1 flex flex-col justify-around">
            <InterlinearRow
              ar="اَللّٰهُمَّ إِنِّي أَسْأَلُكَ الِاسْتِمْسَاكَ بِسُنَّتِهِ وَأَعُوذُ بِكَ"
              ro="Allahumma innee as'alukal-istimsaka bi-sunnatihi wa a'oodhu bika"
            />
            <InterlinearRow
              ar="مِنَ الْإِنْحِرَافِ عَمَّا جَاءَ بِهِ"
              ro="minal-inhirafi 'amma ja'a bih."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ إِنِّي أَسْأَلُكَ مِنْ خَيْرِ مَا سَأَلَكَ مِنْهُ سَيِّدُنَا"
              ro="Allahumma innee as'aluka min khayri ma sa'alaka minhu Sayyiduna"
            />
            <InterlinearRow
              ar="مُحَمَّدٌ نَّبِيُّكَ وَرَسُولُكَ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ"
              ro="Muhammadunin-nabiyyuka wa rasooluka Sallallahu 'Alayhi Wa Sallam,"
            />
            <InterlinearRow
              ar="وَأَعُوذُ بِكَ مِنْ شَرِّ مَا اسْتَعَاذَكَ مِنْهُ سَيِّدُنَا مُحَمَّدٌ"
              ro="wa a'oodhu bika min sharri masta'adhaka minhu Sayyiduna Muhammadun"
            />
            <InterlinearRow
              ar="نَّبِيُّكَ وَرَسُولُكَ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ"
              ro="nabiyyuka wa rasooluka Sallallahu 'Alayhi Wa Sallam."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ اعْصِمْنِي مِنْ شَرِّ الْفِتَنِ وَعَافِنِي مِنْ جَمِيعِ"
              ro="Allahumma'simnee min sharril-fitani wa 'afinee min jamee'il-"
            />
            <InterlinearRow
              ar="الْمِحَنِ وَأَصْلِحْ مِنِّي مَا ظَهَرَ وَ مَا بَطَنَ وَنَقِّ قَلْبِي مِنَ"
              ro="mihani wa aslih minnee ma zahara wa ma batana wa naqqi qalbee minal-"
            />
            <InterlinearRow
              ar="الْحِقْدِ وَالْحَسَدِ وَلَا تَجْعَلْ عَلَيَّ تَبَاعَةً لِّأَحَدٍ"
              ro="hiqdi wal-hasadi wa la taj'al 'alayya taba'atal-li'ahad."
            />
          </div>
        </PageContainer>

        {/* ================= PAGE 57 (Book Page 57): HIZB 1 (MONDAY) ================= */}
        <PageContainer pageNum="57" headerTitle="يَوْمُ الاِثْنَيْنِ / پِير" headerRo="Yaum al-Ithnayn (Monday)">
          <div className="flex-1 flex flex-col justify-around">
            <InterlinearRow
              ar="اَللّٰهُمَّ إِنِّي أَسْأَلُكَ الْأَخْذَ بِأَحْسَنِ مَا تَعْلَمُ وَالتَّرْكَ"
              ro="Allahumma innee as'alukal-akhdha bi-ahsani ma ta'lamu wat-tarka"
            />
            <InterlinearRow
              ar="لِسَيِّئِ مَا تَعْلَمُ وَأَسْأَلُكَ التَّكَفُّلَ بِالرِّزْقِ وَالزُّهْدَ"
              ro="lisayyi'i ma ta'lamu wa as'alukat-takaffula bir-rizqi waz-zuhda"
            />
            <InterlinearRow
              ar="فِي الْكَفَافِ وَالْمَخْرَجَ بِالْبَيَانِ مِنْ كُلِّ شُبْهَةٍ"
              ro="fil-kafafi wal-makhraja bil-bayani min kulli shubhatin"
            />
            <InterlinearRow
              ar="وَالْفَلَجَ بِالصَّوَابِ فِي كُلِّ حُجَّةٍ وَالْعَدْلَ فِي الْغَضَبِ"
              ro="wal-falaja bis-sawabi fee kulli hujjatin wal-'adla fil-ghadabi"
            />
            <InterlinearRow
              ar="وَالرِّضَا وَالتَّسْلِيمَ لِمَا يَجْرِي بِهِ الْقَضَاءُ"
              ro="war-rida wat-tasleema lima yajree bihil-qada'u"
            />
            <InterlinearRow
              ar="وَالِاقْتِصَادَ فِي الْفَقْرِ وَالْغِنَى وَالتَّوَاضُعَ فِي الْقَوْلِ"
              ro="wal-iqtisada fil-faqri wal-ghina wat-tawadu'a fil-qawli"
            />
            <InterlinearRow
              ar="وَالْفِعْلِ وَالصِّدْقَ فِي الْجِدِّ وَالْهَزْلِ"
              ro="wal-fi'li was-sidqa fil-jiddi wal-hazl."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ إِنَّ لِي ذُنُوبًا فِيمَا بَيْنِي وَبَيْنَكَ وَذُنُوبًا فِيمَا"
              ro="Allahumma inna lee dhunooban feema baynee wa baynaka wa dhunooban feema"
            />
            <InterlinearRow
              ar="بَيْنِي وَ بَيْنَ خَلْقِكَ اَللَّهُمَّ مَا كَانَ لَكَ مِنْهَا فَاغْفِرْهُ"
              ro="baynee wa bayna khalqika, Allahumma ma kana laka minha faghfirh."
            />
          </div>
        </PageContainer>

        {/* ================= PAGE 58 (Book Page 58): HIZB 1 (MONDAY) ================= */}
        <PageContainer pageNum="58" headerTitle="يَوْمُ الاِثْنَيْنِ / پِير" headerRo="Yaum al-Ithnayn (Monday)">
          <div className="flex-1 flex flex-col justify-around">
            <InterlinearRow
              ar="وَمَا كَانَ مِنْهَا لِخَلْقِكَ فَتَحَمَّلْهُ عَنِّي وَأَغْنِنِي بِفَضْلِكَ"
              ro="Wa ma kana minha likhalqika fatahammalhu 'annee wa aghninee bifadlika"
            />
            <InterlinearRow
              ar="إِنَّكَ وَاسِعُ الْمَغْفِرَةِ"
              ro="innaka Wasi'ul-maghfirah."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ نَوِّرْ بِالْعِلْمِ قَلْبِي وَاسْتَعْمِلْ بِطَاعَتِكَ بَدَنِي"
              ro="Allahumma nawwir bil-'ilmi qalbee wasta'mil bita'atika badanee"
            />
            <InterlinearRow
              ar="وَخَلِّصْ مِنَ الْفِتَنِ سِرِّي وَاشْغَلْ بِالِاعْتِبَارِ فِكْرِي"
              ro="wa khallis minal-fitani sirree washghal bil-i'tibari fikree"
            />
            <InterlinearRow
              ar="وَقِنِي شَرَّ وَسَاوِسِ الشَّيْطَانِ وَأَجِرْنِي مِنْهُ يَا رَحْمٰنُ"
              ro="wa qinee sharra wasawisish-shaytani wa ajirnee minhu ya Rahmanu"
            />
            <InterlinearRow
              ar="حَتَّى لَا يَكُونَ لَهُ عَلَيَّ سُلْطَانٌ"
              ro="hatta la yakoona lahu 'alayya sultan."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ إِنِّي أَسْأَلُكَ مِنْ خَيْرِ مَا تَعْلَمُ وَأَعُوذُ بِكَ مِنْ"
              ro="Allahumma innee as'aluka min khayri ma ta'lamu wa a'oodhu bika min"
            />
            <InterlinearRow
              ar="شَرِّ مَا تَعْلَمُ وَأَسْتَغْفِرُكَ مِنْ كُلِّ مَا تَعْلَمُ"
              ro="sharri ma ta'lamu wa astaghfiruka min kulli ma ta'lamu"
            />
            <InterlinearRow
              ar="إِنَّكَ تَعْلَمُ وَلَا نَعْلَمُ وَأَنْتَ عَلَّامُ الْغُيُوبِ"
              ro="innaka ta'lamu wa la na'lamu wa Anta 'Allamul-Ghuyoob."
            />
          </div>
        </PageContainer>

        {/* ================= PAGE 59 (Book Page 59): HIZB 1 CONCLUSION (MONDAY) ================= */}
        <PageContainer pageNum="59" headerTitle="يَوْمُ الاِثْنَيْنِ / پِير" headerRo="Yaum al-Ithnayn (Monday Conclusion)">
          <div className="flex-1 flex flex-col justify-around py-6">
            <InterlinearRow
              ar="اَللّٰهُمَّ ارْحَمْنِي مِنْ زَمَانِي هٰذَا وَإِحْدَاقِ الْفِتَنِ"
              ro="Allahummar-hamnee min zamanee hadha wa ihdaqil-fitani"
            />
            <InterlinearRow
              ar="وَتَطَاوُلِ أَهْلِ الْجُرْأَةِ عَلَيَّ وَاسْتِضْعَافِهِمْ إِيَّايَ"
              ro="wa tatawuli ahlil-jur'ati 'alayya wastid'afihim iyya'i."
            />
            <InterlinearRow
              ar="اَللّٰهُمَّ اجْعَلْنِي مِنْكَ فِي عِيَاذٍ مَّنِيعٍ وَحِرْزٍ حَصِينٍ"
              ro="Allahummaj'alnee minka fee 'iyadhim-manee'in wa hirzin haseenin"
            />
            <InterlinearRow
              ar="مِنْ جَمِيعِ خَلْقِكَ حَتَّى تُبَلِّغَنِي أَجَلِي مُعَافًى"
              ro="min jamee'i khalqika hatta tuballighanee ajalee mu'afa."
            />
          </div>

          <div className="my-4 text-center">
            <div className="inline-block border border-amber-800/60 px-5 py-1.5 rounded-full bg-amber-50 text-amber-900 font-cinzel text-xs font-bold tracking-widest uppercase">
              Khatm al-Ḥizb al-Awwal (Monday Litany Completed)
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