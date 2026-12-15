const profiles={
 S:{name:"Strateg wyników",color:"#48667A",motto:"Dobrze? Możemy jeszcze lepiej.",description:"Lubisz konkretne cele, sprawne działanie i widoczne rezultaty. Potrafisz nadawać pracy kierunek.",risk:"Nie pozwól, aby każdy kolejny sukces automatycznie oznaczał kolejne wymagania.",tip:"Oceniaj nie tylko wyniki, ale również koszt ich osiągania."},
 W:{name:"Architekt zaangażowania",color:"#61755D",motto:"Dobry wynik zaczyna się od dobrego zespołu.",description:"Stawiasz na relacje, komunikację i zrozumienie potrzeb pracowników.",risk:"Troska o relacje może utrudniać podejmowanie niepopularnych decyzji.",tip:"Łącz wsparcie z jasnym określaniem oczekiwań."},
 T:{name:"Mistrz nagród",color:"#B65D45",motto:"Dobra praca zasługuje na uznanie.",description:"Cenisz przejrzyste zasady, sprawiedliwe wynagradzanie i docenianie osiągnięć.",risk:"Nie każdą trudność pracownika można rozwiązać kolejną nagrodą.",tip:"Oprócz wynagrodzenia zwracaj uwagę na sens pracy, autonomię i obciążenie."},
 D:{name:"Kapitan autonomii",color:"#817085",motto:"Ufam, że znajdziecie rozwiązanie.",description:"Dajesz pracownikom swobodę działania i przestrzeń do samodzielnego podejmowania decyzji.",risk:"Autonomia bez odpowiedniego wsparcia może stać się poczuciem pozostawienia samemu sobie.",tip:"Deleguj odpowiedzialność, ale pozostań dostępny dla zespołu."}
};
const questions=[
 {q:"Pracownik kolejny raz kończy zadanie przed terminem. Co robisz?",a:[["S","Proponuję mu ambitniejsze wyzwanie."],["W","Doceniam jego wysiłek i rozmawiam z nim."],["T","Nagradzam ponadprzeciętny wynik."],["D","Pozwalam mu wybrać kolejne zadanie."]]},
 {q:"Zespół nie osiągnął miesięcznego celu. Co robisz najpierw?",a:[["D","Proszę zespół o własny plan poprawy."],["T","Weryfikuję zasady nagradzania za wyniki."],["W","Rozmawiam o napotkanych trudnościach."],["S","Analizuję wyniki i ustalam priorytety."]]},
 {q:"Do zespołu dołącza nowy pracownik. Na czym się skupiasz?",a:[["W","Na jego dobrym przyjęciu przez zespół."],["S","Na konkretnych celach wdrożenia."],["D","Na rozwijaniu jego samodzielności."],["T","Na jasnych zasadach pracy i oceny."]]},
 {q:"Zespół odniósł duży sukces. Jak go celebrujesz?",a:[["T","Przyznaję nagrodę za osiągnięcie."],["D","Pytam zespół, jak chce świętować."],["S","Podsumowuję sukces i wyznaczam kolejny cel."],["W","Doceniam indywidualny wkład każdej osoby."]]},
 {q:"Pracownik zgłasza nadmiar obowiązków. Twoja reakcja?",a:[["W","Rozmawiam z nim o źródłach przeciążenia."],["T","Uzgadniam zakres i warunki dodatkowej pracy."],["S","Ustalam na nowo priorytety zadań."],["D","Pozwalam mu zdecydować, co można odłożyć."]]},
 {q:"Pojawia się nowy, wymagający projekt. Jak rozdzielasz zadania?",a:[["T","Ustalam odpowiedzialność i zasady rozliczenia."],["D","Pozwalam zespołowi samodzielnie się podzielić."],["W","Uwzględniam zainteresowania i potrzeby ludzi."],["S","Dobieram pracowników według kompetencji."]]},
 {q:"Udzielasz pracownikowi informacji zwrotnej. Co jest najważniejsze?",a:[["D","Żeby sam wybrał kierunek dalszego rozwoju."],["S","Konkretne wskazanie obszarów do poprawy."],["T","Odniesienie do wcześniej ustalonych kryteriów."],["W","Zrozumienie jego perspektywy."]]},
 {q:"W piątek pojawia się pilne zadanie. Jak reagujesz?",a:[["S","Zmieniam priorytety i organizuję pracę."],["W","Sprawdzam możliwości zespołu i potrzebne wsparcie."],["D","Daję zespołowi swobodę wyboru rozwiązania."],["T","Uzgadniam zasady rozliczenia dodatkowej pracy."]]},
 {q:"Pracownik chce się rozwijać. Co proponujesz?",a:[["W","Rozmowę o jego zainteresowaniach i potrzebach."],["D","Samodzielny wybór szkolenia lub projektu."],["S","Rozwój kompetencji potrzebnych zespołowi."],["T","Jasną ścieżkę rozwoju i awansu."]]},
 {q:"Dwóch pracowników pozostaje w konflikcie. Jak działasz?",a:[["T","Odwołuję się do wspólnie ustalonych zasad."],["S","Ustalam rozwiązanie pozwalające kontynuować pracę."],["D","Daję im przestrzeń do wypracowania porozumienia."],["W","Wysłuchuję perspektywy obu osób."]]},
 {q:"Twój zespół pracuje zdalnie. Co jest dla Ciebie najważniejsze?",a:[["D","Swoboda organizowania własnej pracy."],["W","Regularny kontakt i poczucie przynależności."],["T","Jasne zasady współpracy i dyspozycyjności."],["S","Mierzalne rezultaty, niezależnie od miejsca pracy."]]},
 {q:"Z czego składa się idealne spotkanie zespołowe?",a:[["S","Krótki przegląd wyników i priorytetów."],["T","Konkretne ustalenia i podział odpowiedzialności."],["W","Rozmowa o potrzebach i trudnościach zespołu."],["D","Pomysły i inicjatywy pracowników."]]},
 {q:"Jaką cechę najbardziej cenisz u pracownika?",a:[["T","Rzetelność i dotrzymywanie ustaleń."],["W","Umiejętność współpracy."],["D","Samodzielność."],["S","Skuteczność."]]},
 {q:"Termin projektu staje się trudny do dotrzymania. Co robisz?",a:[["S","Odkładam mniej istotne zadania."],["D","Proszę zespół o zaproponowanie rozwiązania."],["W","Rozmawiam o możliwościach i ograniczeniach."],["T","Uzgadniam nowe warunki realizacji projektu."]]},
 {q:"Ten sam pracownik zawsze pomaga pozostałym. Co robisz?",a:[["W","Doceniam go i sprawdzam jego obciążenie."],["T","Uwzględniam tę pomoc w ocenie i nagrodach."],["S","Rozdzielam obowiązki, by zwiększyć efektywność."],["D","Zachęcam zespół do ustalenia zasad wzajemnej pomocy."]]},
 {q:"Które zdanie najlepiej opisuje Twoją filozofię zarządzania?",a:[["D","Zaufanie daje ludziom przestrzeń do działania."],["S","Dobry plan prowadzi do dobrych wyników."],["T","Jasne zasady budują dobrą współpracę."],["W","Silny zespół zaczyna się od dobrych relacji."]]}
];
const checklistQuestions=[
 "Czy wiem, którzy pracownicy są najbardziej obciążeni?",
 "Czy nagradzam efektywność dodatkowymi obowiązkami?",
 "Czy pracownicy mogą zgłosić, że nie są w stanie przyjąć kolejnego zadania?",
 "Czy motywuję do osiągania wyników, czy do ciągłego udowadniania własnej wartości?",
 "Czy zapewniam zasoby adekwatne do stawianych wymagań?",
 "Czy dostrzegam koszty osiąganych przez zespół wyników?",
 "Czy moje działania rozwiązują przyczyny problemów, czy jedynie ich skutki?"
];
const references=[
 ["Moeller, J., Ivcevic, Z., White, A. E., Menges, J. I., Brackett, M. A. (2018). Highly engaged but burned out: intra-individual profiles in the US workforce. Career Development International, 23(1), 86–105.", "https://www.business.uzh.ch/dam/jcr:a5888585-10c1-4b90-8352-0d5007d5f707/Highly_Engaged_but_Burned_Out_FINALSept20_copy.pdf", "Pełny tekst PDF – Uniwersytet w Zurychu", "https://www.sciencedirect.com/science/article/pii/S1362043618000089", "Opis artykułu – ScienceDirect"],
 ["Van den Broeck, A., Howard, J. L., Van Vaerenbergh, Y., Leroy, H., Gagné, M. (2021). Beyond intrinsic and extrinsic motivation: A meta-analysis on self-determination theory’s multidimensional conceptualization of work motivation. Organizational Psychology Review, 11(3), 240–273.", "https://selfdeterminationtheory.org/wp-content/uploads/2023/10/2021_VandenBroeckEtAl_Beyond.pdf", "Pełny tekst PDF – Self-Determination Theory", "https://journals.sagepub.com/doi/10.1177/20413866211006173", "Strona wydawcy – SAGE"],
 ["Bolino, M. C., Hsiung, H. H., Harvey, J., LePine, J. A. (2015). “Well, I'm tired of tryin'!” Organizational citizenship behavior and citizenship fatigue. Journal of Applied Psychology, 100(1), 56–74.", "https://scholars.lib.ntu.edu.tw/entities/publication/ae76fb00-6a4a-4b72-822b-5b45727f9704", "Abstrakt – National Taiwan University", "https://pubmed.ncbi.nlm.nih.gov/25111252/", "Dane publikacji – PubMed"],
 ["Bolino, M. C., Turnley, W. H., Gilstrap, J. B., Suazo, M. M. (2010). Citizenship under pressure: What's a “good soldier” to do? Journal of Organizational Behavior, 31(6), 835–855.", "https://aquila.usm.edu/fac_pubs/731/", "Abstrakt – University of Southern Mississippi", "https://onlinelibrary.wiley.com/doi/10.1002/job.635", "Strona wydawcy – Wiley"],
 ["Schaufeli, W. B., Taris, T. W., van Rhenen, W. (2008). Workaholism, Burnout, and Work Engagement: Three of a Kind or Three Different Kinds of Employee Well-being? Applied Psychology, 57(2), 173–203.", "https://www.wilmarschaufeli.nl/publications/Schaufeli/288.pdf", "Pełny tekst PDF – strona autora", "https://onlinelibrary.wiley.com/doi/10.1111/j.1464-0597.2007.00285.x", "Strona wydawcy – Wiley"],
 ["Bakker, A. B., Demerouti, E., Sanz-Vergel, A. (2023). Job Demands–Resources Theory: Ten Years Later. Annual Review of Organizational Psychology and Organizational Behavior, 10, 25–53.", "https://www.annualreviews.org/content/journals/10.1146/annurev-orgpsych-120920-053933", "Strona artykułu – Annual Reviews", null, null],
 ["Tummers, L. G., Bakker, A. B. (2021). Leadership and Job Demands-Resources Theory: A Systematic Review. Frontiers in Psychology, 12, 722080.", "https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2021.722080/full", "Pełny tekst – Frontiers", null, null],
 ["Bes, I., Shoman, Y., Al-Gobari, M., Rousson, V., Guseva Canu, I. (2023). Organizational interventions and occupational burnout: a meta-analysis with focus on exhaustion. International Archives of Occupational and Environmental Health, 96, 1211–1223.", "https://link.springer.com/article/10.1007/s00420-023-02009-z", "Pełny tekst – Springer Nature", null, null],
 ["Chrupała-Pniak, M., Turska, E. (2020). Rodzaj motywacji a ryzyko wypalenia zawodowego wśród pracowników organizacji korporacyjnych. Zarządzanie Zasobami Ludzkimi, 3–4, 113–125.", "https://zzl.ipiss.com.pl/article/141677/pl", "Artykuł – Zarządzanie Zasobami Ludzkimi", null, null],
 ["Hetrick, A. L., Jacobson, R. P. (2025). Receiving help at work mitigates the negative consequences of performance pressure: implications for depletion and citizenship behavior. The Journal of Social Psychology, 165(1), 102–118.", "https://pubmed.ncbi.nlm.nih.gov/38170635/", "Abstrakt – PubMed", "https://openalex.org/W4390535068", "Dane publikacji i abstrakt – OpenAlex"],
 ["WHO (2019). Burn-out an occupational phenomenon: International Classification of Diseases.", "https://www.who.int/news-room/detail/28-05-2019-burn-out-an-occupational-phenomenon-international-classification-of-diseases", "Komunikat WHO – wypalenie zawodowe", null, null],
 ["WHO (2022). Guidelines on mental health at work.", "https://www.who.int/publications/i/item/9789240053052", "Wytyczne WHO – zdrowie psychiczne w pracy", null, null]
];
function scoreQuiz(answers){
 const scores={S:0,W:0,T:0,D:0};
 answers.forEach(key=>{if(Object.hasOwn(scores,key))scores[key]++});
 const sorted=Object.keys(scores).sort((a,b)=>scores[b]-scores[a]);
 const winners=sorted.filter(k=>scores[k]===scores[sorted[0]]);
 return {scores,sorted,winners,percent:key=>new Intl.NumberFormat("pl-PL",{maximumFractionDigits:1}).format(scores[key]/questions.length*100)};
}
if(typeof module!=="undefined"&&module.exports)module.exports={profiles,questions,checklistQuestions,references,scoreQuiz};
