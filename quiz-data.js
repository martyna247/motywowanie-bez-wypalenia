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
 ["A.B. Bakker, E. Demerouti, A. Sanz-Vergel", "Job Demands-Resources Theory: Ten Years Later", "„Annual Review of Organizational Psychology and Organizational Behavior” 2023, t. 10, s. 25-53"],
 ["I. Bes, Y. Shoman, M. Al-Gobari, V. Rousson, I. Guseva Canu", "Organizational interventions and occupational burnout: a meta-analysis with focus on exhaustion", "„International Archives of Occupational and Environmental Health” 2023, t. 96, s. 1211-1223"],
 ["M.C. Bolino, W.H. Turnley, J.B. Gilstrap, M.M. Suazo", "Citizenship under pressure: What’s a “good soldier” to do?", "„Journal of Organizational Behavior” 2010, t. 31, nr 6, s. 835-855"],
 ["M.C. Bolino, H.H. Hsiung, J. Harvey, J.A. LePine", "“Well, I’m tired of tryin’!” Organizational citizenship behavior and citizenship fatigue", "„Journal of Applied Psychology” 2015, t. 100, nr 1, s. 56-74"],
 ["M. Chrupała-Pniak, E. Turska", "Rodzaj motywacji a ryzyko wypalenia zawodowego wśród pracowników organizacji korporacyjnych", "„Zarządzanie Zasobami Ludzkimi” 2020, t. 134-135, nr 3-4, s. 113-125"],
 ["R. Derbis, Ł. Baka", "Znaczenie wsparcia społecznego i zaangażowania w pracę dla związku stresorów w pracy i wypalenia zawodowego", "„Czasopismo Psychologiczne” 2011, t. 17, nr 2, s. 277-287"],
 ["A.L. Hetrick, R.P. Jacobson", "Receiving help at work mitigates the negative consequences of performance pressure: implications for depletion and citizenship behavior", "„The Journal of Social Psychology” 2025, t. 165, nr 1, s. 102-118"],
 ["Ł. Kapica, Ł. Baka, A. Najmiec", "Job Crafting jako metoda budowania zasobów i pozytywnych postaw młodych pracowników wobec pracy. Poradnik dla pracowników i pracodawców", "CIOP-PIB, Warszawa 2022"],
 ["Ł. Kapica, Ł. Baka, A. Stachura-Krzyształowicz", "Zasoby a zaangażowanie w pracę: mediacyjna rola satysfakcji potrzeb podstawowych", "„Medycyna Pracy” 2022, t. 73, nr 5, s. 407-416"],
 ["J. Moeller, Z. Ivcevic, A.E. White, J.I. Menges, M.A. Brackett", "Highly engaged but burned out: intra-individual profiles in the US workforce", "„Career Development International” 2018, t. 23, nr 1, s. 86-105"],
 ["Narodowy Fundusz Zdrowia", "Leczenie ambulatoryjne dorosłych", "pacjent.gov.pl, 15.10.2021, aktualizacja 15.04.2025"],
 ["W.B. Schaufeli, T.W. Taris, W. van Rhenen", "Workaholism, Burnout, and Work Engagement: Three of a Kind or Three Different Kinds of Employee Well-being?", "„Applied Psychology” 2008, t. 57, nr 2, s. 173-203"],
 ["L.G. Tummers, A.B. Bakker", "Leadership and Job Demands-Resources Theory: A Systematic Review", "„Frontiers in Psychology” 2021, t. 12, art. 722080"],
 ["A. Van den Broeck, J.L. Howard, Y. Van Vaerenbergh, H. Leroy, M. Gagné", "Beyond intrinsic and extrinsic motivation: A meta-analysis on self-determination theory’s multidimensional conceptualization of work motivation", "„Organizational Psychology Review” 2021, t. 11, nr 3, s. 240-273"],
 ["World Health Organization", "Burn-out an “occupational phenomenon”: International Classification of Diseases", "28.05.2019"],
 ["World Health Organization", "WHO guidelines on mental health at work", "Genewa 2022"]
];
function scoreQuiz(answers){
 const scores={S:0,W:0,T:0,D:0};
 answers.forEach(key=>{if(Object.hasOwn(scores,key))scores[key]++});
 const sorted=Object.keys(scores).sort((a,b)=>scores[b]-scores[a]);
 const winners=sorted.filter(k=>scores[k]===scores[sorted[0]]);
 return {scores,sorted,winners,percent:key=>new Intl.NumberFormat("pl-PL",{maximumFractionDigits:1}).format(scores[key]/questions.length*100)};
}
if(typeof module!=="undefined"&&module.exports)module.exports={profiles,questions,checklistQuestions,references,scoreQuiz};
