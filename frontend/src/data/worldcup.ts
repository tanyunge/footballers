export interface Player {
  id: number;
  name: string;
  position: string;
  number: number;
  age: number;
  country: string;
  photo: string;
  bio: string;
}

export interface Team {
  id: number;
  name: string;
  country: string;
  flag: string;
  fifaRanking: number;
  worldCupTitles: number;
  description: string;
  history: string;
  style: string;
  players: Player[];
}

export interface WorldCupEdition {
  year: number;
  host: string;
  champion: string;
  runnerUp: string;
  thirdPlace: string;
  fourthPlace: string;
  teams: number;
  matches: number;
  goals: number;
}

export interface WorldCupFact {
  id: number;
  title: string;
  content: string;
  icon: string;
}

export const teams: Team[] = [
  {
    id: 1,
    name: "Brazil",
    country: "Brazil",
    flag: "br",
    fifaRanking: 3,
    worldCupTitles: 5,
    description: "The Brazil national football team is one of the most successful national teams in the world, having won the World Cup five times and renowned for their technically fluent attacking style of play.",
    history: "Brazil has participated in every World Cup since the inaugural tournament in 1930, the only nation to achieve this feat. They won the tournament in 1958, 1962, 1970, 1994, and 2002, featuring legendary players such as Pele, Ronaldo, and Ronaldinho.",
    style: "Brazilian football is famous for its 'Samba football' style characterized by technical finesse and fluid passing, emphasizing individual skill and creativity while focusing on attack and ball control.",
    players: [
      {
        id: 1,
        name: "Alisson",
        position: "Goalkeeper",
        number: 1,
        age: 31,
        country: "Brazil",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Alisson_Becker_2019_%28cropped%29.jpg/200px-Alisson_Becker_2019_%28cropped%29.jpg",
        bio: "Brazil's first-choice goalkeeper, currently playing for Liverpool FC, known for his excellent shot-stopping ability and footwork."
      },
      {
        id: 2,
        name: "Marquinhos",
        position: "Defender",
        number: 4,
        age: 29,
        country: "Brazil",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Marquinhos_2018.jpg/200px-Marquinhos_2018.jpg",
        bio: "Brazil's center-back, currently playing for Paris Saint-Germain, known for his solid defending and leadership qualities."
      },
      {
        id: 3,
        name: "Casemiro",
        position: "Midfielder",
        number: 5,
        age: 31,
        country: "Brazil",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Casemiro_2022.jpg/200px-Casemiro_2022.jpg",
        bio: "Brazil's midfield anchor, currently playing for Manchester United, known for his defensive abilities and passing accuracy."
      },
      {
        id: 4,
        name: "Neymar",
        position: "Forward",
        number: 10,
        age: 31,
        country: "Brazil",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Neymar_2022.jpg/200px-Neymar_2022.jpg",
        bio: "Brazil's captain, currently playing for Al Hilal, known for his technical finesse and dribbling ability."
      },
      {
        id: 5,
        name: "Vinicius Junior",
        position: "Forward",
        number: 20,
        age: 23,
        country: "Brazil",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Vin%C3%ADcius_J%C3%BAnior_2022.jpg/200px-Vin%C3%ADcius_J%C3%BAnior_2022.jpg",
        bio: "Brazil's young forward, currently playing for Real Madrid, known for his pace and dribbling ability."
      }
    ]
  },
  {
    id: 2,
    name: "Argentina",
    country: "Argentina",
    flag: "ar",
    fifaRanking: 1,
    worldCupTitles: 3,
    description: "The Argentina national football team is one of South America's most successful teams, having won the World Cup three times and renowned for their passionate style of play and legendary players.",
    history: "Argentina won the World Cup in 1978, 1986, and 2022. Diego Maradona's 'Hand of God' and 'Goal of the Century' in 1986 became iconic moments in World Cup history. In recent years, Lionel Messi's leadership has brought Argentina back to the top of world football.",
    style: "Argentine football is characterized by its technical skill, attacking flair, and passion, emphasizing individual technique and team coordination while focusing on ball control and creating opportunities.",
    players: [
      {
        id: 6,
        name: "Emiliano Martinez",
        position: "Goalkeeper",
        number: 23,
        age: 31,
        country: "Argentina",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Emiliano_Mart%C3%ADnez_2022.jpg/200px-Emiliano_Mart%C3%ADnez_2022.jpg",
        bio: "Argentina's first-choice goalkeeper, currently playing for Aston Villa, known for his excellent shot-stopping ability and leadership."
      },
      {
        id: 7,
        name: "Cristian Romero",
        position: "Defender",
        number: 13,
        age: 25,
        country: "Argentina",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Cristian_Romero_2022.jpg/200px-Cristian_Romero_2022.jpg",
        bio: "Argentina's center-back, currently playing for Tottenham Hotspur, known for his solid defending and aerial ability."
      },
      {
        id: 8,
        name: "Rodrigo De Paul",
        position: "Midfielder",
        number: 7,
        age: 29,
        country: "Argentina",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Rodrigo_De_Paul_2022.jpg/200px-Rodrigo_De_Paul_2022.jpg",
        bio: "Argentina's midfielder, currently playing for Atletico Madrid, known for his work rate and passing accuracy."
      },
      {
        id: 9,
        name: "Lionel Messi",
        position: "Forward",
        number: 10,
        age: 36,
        country: "Argentina",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Lionel_Messi_2022.jpg/200px-Lionel_Messi_2022.jpg",
        bio: "Argentina's captain, currently playing for Inter Miami, widely regarded as one of the greatest footballers of all time, known for his technical brilliance and goal-scoring ability."
      },
      {
        id: 10,
        name: "Julian Alvarez",
        position: "Forward",
        number: 9,
        age: 23,
        country: "Argentina",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Julian_%C3%81lvarez_2022.jpg/200px-Julian_%C3%81lvarez_2022.jpg",
        bio: "Argentina's young forward, currently playing for Manchester City, known for his pace and goal-scoring ability."
      }
    ]
  },
  {
    id: 3,
    name: "France",
    country: "France",
    flag: "fr",
    fifaRanking: 2,
    worldCupTitles: 2,
    description: "The France national football team is one of Europe's most successful teams, having won the World Cup twice and renowned for their strong squad and tactical flexibility.",
    history: "France won the World Cup in 1998 and 2018. They triumphed on home soil in 1998 and lifted the trophy again in Russia in 2018. France boasts numerous world-class players and remains one of the top teams in world football.",
    style: "French football is characterized by tactical flexibility, physical strength, and rapid counter-attacks, emphasizing team coordination and defensive organization.",
    players: [
      {
        id: 11,
        name: "Hugo Lloris",
        position: "Goalkeeper",
        number: 1,
        age: 36,
        country: "France",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Hugo_Lloris_2018.jpg/200px-Hugo_Lloris_2018.jpg",
        bio: "France's captain, currently playing for Tottenham Hotspur, known for his experience and leadership."
      },
      {
        id: 12,
        name: "Raphael Varane",
        position: "Defender",
        number: 4,
        age: 30,
        country: "France",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Rapha%C3%ABl_Varane_2018.jpg/200px-Rapha%C3%ABl_Varane_2018.jpg",
        bio: "France's center-back, currently playing for Manchester United, known for his solid defending and passing ability."
      },
      {
        id: 13,
        name: "Aurelien Tchouameni",
        position: "Midfielder",
        number: 8,
        age: 23,
        country: "France",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Aur%C3%A9lien_Tchouam%C3%A9ni_2022.jpg/200px-Aur%C3%A9lien_Tchouam%C3%A9ni_2022.jpg",
        bio: "France's midfielder, currently playing for Real Madrid, known for his defensive abilities and passing accuracy."
      },
      {
        id: 14,
        name: "Kylian Mbappe",
        position: "Forward",
        number: 10,
        age: 24,
        country: "France",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Kylian_Mbapp%C3%A9_2022.jpg/200px-Kylian_Mbapp%C3%A9_2022.jpg",
        bio: "France's forward, currently playing for Paris Saint-Germain, known for his pace and goal-scoring ability, widely regarded as one of the best young players in world football."
      },
      {
        id: 15,
        name: "Karim Benzema",
        position: "Forward",
        number: 9,
        age: 35,
        country: "France",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Karim_Benzema_2022.jpg/200px-Karim_Benzema_2022.jpg",
        bio: "France's forward, currently playing for Al Ittihad, known for his technical finesse and goal-scoring ability."
      }
    ]
  },
  {
    id: 4,
    name: "Germany",
    country: "Germany",
    flag: "de",
    fifaRanking: 4,
    worldCupTitles: 4,
    description: "The Germany national football team is one of the most successful national teams in the world, having won the World Cup four times and renowned for their disciplined approach and tactical excellence.",
    history: "Germany won the World Cup in 1954, 1974, 1990, and 2014. They have also finished as runners-up four times and have a rich history of success in international football, producing some of the game's greatest players.",
    style: "German football is characterized by discipline, tactical organization, and efficiency, emphasizing teamwork, physicality, and a methodical approach to both attack and defense.",
    players: [
      {
        id: 16,
        name: "Manuel Neuer",
        position: "Goalkeeper",
        number: 1,
        age: 38,
        country: "Germany",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Manuel_Neuer_2019.jpg/200px-Manuel_Neuer_2019.jpg",
        bio: "Germany's captain and goalkeeper, currently playing for Bayern Munich, known for his shot-stopping ability and sweeper-keeper style."
      },
      {
        id: 17,
        name: "Joshua Kimmich",
        position: "Defender",
        number: 6,
        age: 28,
        country: "Germany",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Joshua_Kimmich_2020.jpg/200px-Joshua_Kimmich_2020.jpg",
        bio: "Germany's versatile defender, currently playing for Bayern Munich, known for his passing accuracy and defensive abilities."
      },
      {
        id: 18,
        name: "Leon Goretzka",
        position: "Midfielder",
        number: 8,
        age: 29,
        country: "Germany",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Leon_Goretzka_2018.jpg/200px-Leon_Goretzka_2018.jpg",
        bio: "Germany's midfielder, currently playing for Bayern Munich, known for his physicality and goal-scoring ability."
      },
      {
        id: 19,
        name: "Ilkay Gundogan",
        position: "Midfielder",
        number: 21,
        age: 33,
        country: "Germany",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Ilkay_G%C3%BCndo%C4%9Fan_2022.jpg/200px-Ilkay_G%C3%BCndo%C4%9Fan_2022.jpg",
        bio: "Germany's midfielder, currently playing for Barcelona, known for his passing accuracy and leadership."
      },
      {
        id: 20,
        name: "Timo Werner",
        position: "Forward",
        number: 9,
        age: 27,
        country: "Germany",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Timo_Werner_2018.jpg/200px-Timo_Werner_2018.jpg",
        bio: "Germany's forward, currently playing for RB Leipzig, known for his pace and goal-scoring ability."
      }
    ]
  },
  {
    id: 5,
    name: "Spain",
    country: "Spain",
    flag: "es",
    fifaRanking: 5,
    worldCupTitles: 1,
    description: "The Spain national football team is known for their 'tiki-taka' style of play and was the dominant force in world football during the 2010s, winning the World Cup in 2010 and consecutive European Championships.",
    history: "Spain won their first and only World Cup in 2010, defeating the Netherlands in the final. They also won the European Championship in 2008 and 2012, establishing a golden era of Spanish football characterized by technical excellence and possession-based football.",
    style: "Spanish football is characterized by 'tiki-taka' - a possession-based style emphasizing short passes, movement off the ball, and maintaining control of the game through technical excellence and tactical discipline.",
    players: [
      {
        id: 21,
        name: "Unai Simon",
        position: "Goalkeeper",
        number: 1,
        age: 26,
        country: "Spain",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Unai_Sim%C3%B3n_2021.jpg/200px-Unai_Sim%C3%B3n_2021.jpg",
        bio: "Spain's first-choice goalkeeper, currently playing for Athletic Bilbao, known for his shot-stopping ability."
      },
      {
        id: 22,
        name: "Marcos Alonso",
        position: "Defender",
        number: 17,
        age: 32,
        country: "Spain",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Marcos_Alonso_2018.jpg/200px-Marcos_Alonso_2018.jpg",
        bio: "Spain's defender, currently playing for Barcelona, known for his crossing ability and defensive solidity."
      },
      {
        id: 23,
        name: "Sergio Busquets",
        position: "Midfielder",
        number: 5,
        age: 34,
        country: "Spain",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Sergio_Busquets_2022.jpg/200px-Sergio_Busquets_2022.jpg",
        bio: "Spain's midfielder, currently playing for Inter Miami, known for his passing accuracy and defensive awareness."
      },
      {
        id: 24,
        name: "Pedri",
        position: "Midfielder",
        number: 8,
        age: 20,
        country: "Spain",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Pedri_2021.jpg/200px-Pedri_2021.jpg",
        bio: "Spain's young midfielder, currently playing for Barcelona, known for his technical skill and vision."
      },
      {
        id: 25,
        name: "Alvaro Morata",
        position: "Forward",
        number: 7,
        age: 30,
        country: "Spain",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Alvaro_Morata_2022.jpg/200px-Alvaro_Morata_2022.jpg",
        bio: "Spain's forward, currently playing for Atletico Madrid, known for his goal-scoring ability."
      }
    ]
  },
  {
    id: 6,
    name: "England",
    country: "England",
    flag: "gb",
    fifaRanking: 6,
    worldCupTitles: 1,
    description: "The England national football team, often referred to as the Three Lions, is one of the oldest national teams in the world and won the World Cup once in 1966 on home soil.",
    history: "England won their only World Cup in 1966, defeating West Germany in the final at Wembley Stadium. They have reached the semi-finals on several occasions, including in 2018 and 2022, and continue to be a major force in international football.",
    style: "English football is characterized by physicality, pace, and direct attacking play, emphasizing set pieces and aerial dominance while also incorporating technical elements in the modern game.",
    players: [
      {
        id: 26,
        name: "Jordan Pickford",
        position: "Goalkeeper",
        number: 1,
        age: 28,
        country: "England",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Jordan_Pickford_2022.jpg/200px-Jordan_Pickford_2022.jpg",
        bio: "England's first-choice goalkeeper, currently playing for Everton, known for his shot-stopping ability."
      },
      {
        id: 27,
        name: "Harry Maguire",
        position: "Defender",
        number: 5,
        age: 30,
        country: "England",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Harry_Maguire_2022.jpg/200px-Harry_Maguire_2022.jpg",
        bio: "England's center-back, currently playing for Manchester United, known for his aerial ability and leadership."
      },
      {
        id: 28,
        name: "Declan Rice",
        position: "Midfielder",
        number: 4,
        age: 24,
        country: "England",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Declan_Rice_2022.jpg/200px-Declan_Rice_2022.jpg",
        bio: "England's midfielder, currently playing for Arsenal, known for his defensive abilities and passing accuracy."
      },
      {
        id: 29,
        name: "Phil Foden",
        position: "Midfielder",
        number: 20,
        age: 23,
        country: "England",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Phil_Foden_2022.jpg/200px-Phil_Foden_2022.jpg",
        bio: "England's midfielder, currently playing for Manchester City, known for his technical skill and goal-scoring ability."
      },
      {
        id: 30,
        name: "Harry Kane",
        position: "Forward",
        number: 9,
        age: 29,
        country: "England",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Harry_Kane_2022.jpg/200px-Harry_Kane_2022.jpg",
        bio: "England's captain and forward, currently playing for Bayern Munich, known for his goal-scoring ability and leadership."
      }
    ]
  },
  {
    id: 7,
    name: "Netherlands",
    country: "Netherlands",
    flag: "nl",
    fifaRanking: 7,
    worldCupTitles: 0,
    description: "The Netherlands national football team, known as Oranje, is known for their attacking style of play and has reached the World Cup final three times, though they have yet to win the tournament.",
    history: "The Netherlands has reached the World Cup final in 1974, 1978, and 2010, finishing as runners-up on each occasion. They are known for their 'Total Football' philosophy and have produced some of the game's greatest players.",
    style: "Dutch football is characterized by 'Total Football' - a fluid tactical system where players can interchange positions, emphasizing possession, movement, and attacking football with technical skill and creativity.",
    players: [
      {
        id: 31,
        name: "Andries Noppert",
        position: "Goalkeeper",
        number: 1,
        age: 28,
        country: "Netherlands",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Andries_Noppert_2022.jpg/200px-Andries_Noppert_2022.jpg",
        bio: "Netherlands' goalkeeper, currently playing for Heerenveen, known for his shot-stopping ability."
      },
      {
        id: 32,
        name: "Virgil van Dijk",
        position: "Defender",
        number: 4,
        age: 32,
        country: "Netherlands",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Virgil_van_Dijk_2022.jpg/200px-Virgil_van_Dijk_2022.jpg",
        bio: "Netherlands' captain and center-back, currently playing for Liverpool, known for his defensive solidity and leadership."
      },
      {
        id: 33,
        name: "Frenkie de Jong",
        position: "Midfielder",
        number: 8,
        age: 26,
        country: "Netherlands",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Frenkie_de_Jong_2022.jpg/200px-Frenkie_de_Jong_2022.jpg",
        bio: "Netherlands' midfielder, currently playing for Barcelona, known for his passing accuracy and vision."
      },
      {
        id: 34,
        name: "Memphis Depay",
        position: "Forward",
        number: 10,
        age: 29,
        country: "Netherlands",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Memphis_Depay_2022.jpg/200px-Memphis_Depay_2022.jpg",
        bio: "Netherlands' forward, currently playing for Atletico Madrid, known for his technical skill and goal-scoring ability."
      },
      {
        id: 35,
        name: "Cody Gakpo",
        position: "Forward",
        number: 7,
        age: 24,
        country: "Netherlands",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Cody_Gakpo_2022.jpg/200px-Cody_Gakpo_2022.jpg",
        bio: "Netherlands' forward, currently playing for Liverpool, known for his pace and goal-scoring ability."
      }
    ]
  },
  {
    id: 8,
    name: "Belgium",
    country: "Belgium",
    flag: "be",
    fifaRanking: 8,
    worldCupTitles: 0,
    description: "The Belgium national football team, known as the Red Devils, has emerged as a major force in world football in recent years, reaching the semi-finals of the 2018 World Cup and achieving the top FIFA ranking.",
    history: "Belgium's best World Cup performance came in 2018 when they finished third. They have consistently performed well in recent tournaments, thanks to a golden generation of players, and continue to be a top contender in international football.",
    style: "Belgian football is characterized by technical skill, tactical flexibility, and attacking flair, emphasizing possession-based football with quick transitions and creative attacking play.",
    players: [
      {
        id: 36,
        name: "Thibaut Courtois",
        position: "Goalkeeper",
        number: 1,
        age: 31,
        country: "Belgium",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Thibaut_Courtois_2022.jpg/200px-Thibaut_Courtois_2022.jpg",
        bio: "Belgium's goalkeeper, currently playing for Real Madrid, known for his shot-stopping ability."
      },
      {
        id: 37,
        name: "Toby Alderweireld",
        position: "Defender",
        number: 2,
        age: 34,
        country: "Belgium",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Toby_Alderweireld_2018.jpg/200px-Toby_Alderweireld_2018.jpg",
        bio: "Belgium's center-back, currently playing for Royal Antwerp, known for his defensive solidity."
      },
      {
        id: 38,
        name: "Kevin De Bruyne",
        position: "Midfielder",
        number: 7,
        age: 31,
        country: "Belgium",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Kevin_De_Bruyne_2022.jpg/200px-Kevin_De_Bruyne_2022.jpg",
        bio: "Belgium's midfielder, currently playing for Manchester City, known for his passing accuracy and vision."
      },
      {
        id: 39,
        name: "Eden Hazard",
        position: "Forward",
        number: 10,
        age: 32,
        country: "Belgium",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Eden_Hazard_2022.jpg/200px-Eden_Hazard_2022.jpg",
        bio: "Belgium's captain and forward, currently playing for Real Madrid, known for his dribbling ability and creativity."
      },
      {
        id: 40,
        name: "Romelu Lukaku",
        position: "Forward",
        number: 9,
        age: 30,
        country: "Belgium",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Romelu_Lukaku_2022.jpg/200px-Romelu_Lukaku_2022.jpg",
        bio: "Belgium's forward, currently playing for Roma, known for his physicality and goal-scoring ability."
      }
    ]
  },
  {
    id: 9,
    name: "Croatia",
    country: "Croatia",
    flag: "hr",
    fifaRanking: 9,
    worldCupTitles: 0,
    description: "The Croatia national football team has established itself as a competitive force in world football, reaching the World Cup final in 2018 and finishing third in 2022.",
    history: "Croatia's best World Cup performances came in 2018 when they finished runners-up to France, and in 2022 when they finished third. They have consistently punched above their weight in international tournaments, thanks to their technical ability and tactical discipline.",
    style: "Croatian football is characterized by technical skill, tactical discipline, and a strong team ethic, emphasizing possession-based football with quick transitions and creative attacking play.",
    players: [
      {
        id: 41,
        name: "Dominik Livakovi膰",
        position: "Goalkeeper",
        number: 1,
        age: 28,
        country: "Croatia",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Dominik_Livakovi%C4%87_2022.jpg/200px-Dominik_Livakovi%C4%87_2022.jpg",
        bio: "Croatia's goalkeeper, currently playing for Dinamo Zagreb, known for his shot-stopping ability."
      },
      {
        id: 42,
        name: "Dejan Lovren",
        position: "Defender",
        number: 6,
        age: 34,
        country: "Croatia",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Dejan_Lovren_2018.jpg/200px-Dejan_Lovren_2018.jpg",
        bio: "Croatia's center-back, currently playing for Zenit Saint Petersburg, known for his defensive solidity."
      },
      {
        id: 43,
        name: "Luka Modri膰",
        position: "Midfielder",
        number: 10,
        age: 37,
        country: "Croatia",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Luka_Modri%C4%87_2022.jpg/200px-Luka_Modri%C4%87_2022.jpg",
        bio: "Croatia's captain and midfielder, currently playing for Real Madrid, known for his passing accuracy and vision."
      },
      {
        id: 44,
        name: "Mateo Kova膷i膰",
        position: "Midfielder",
        number: 8,
        age: 28,
        country: "Croatia",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Mateo_Kova%C4%8Di%C4%87_2022.jpg/200px-Mateo_Kova%C4%8Di%C4%87_2022.jpg",
        bio: "Croatia's midfielder, currently playing for Manchester City, known for his dribbling ability and passing accuracy."
      },
      {
        id: 45,
        name: "Andrej Kramari膰",
        position: "Forward",
        number: 9,
        age: 31,
        country: "Croatia",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Andrej_Kramari%C4%87_2022.jpg/200px-Andrej_Kramari%C4%87_2022.jpg",
        bio: "Croatia's forward, currently playing for Hoffenheim, known for his goal-scoring ability."
      }
    ]
  },
  {
    id: 10,
    name: "Uruguay",
    country: "Uruguay",
    flag: "uy",
    fifaRanking: 10,
    worldCupTitles: 2,
    description: "The Uruguay national football team is one of the most successful national teams in the world, having won the World Cup twice and known for their passionate and combative style of play.",
    history: "Uruguay won the first World Cup in 1930 on home soil and again in 1950. They have a rich footballing history and are known for producing technically gifted players with a strong competitive spirit.",
    style: "Uruguayan football is characterized by passion, physicality, and tactical discipline, emphasizing defensive solidity and quick counter-attacks with technical skill and creativity.",
    players: [
      {
        id: 46,
        name: "Fernando Muslera",
        position: "Goalkeeper",
        number: 1,
        age: 36,
        country: "Uruguay",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Fernando_Muslera_2018.jpg/200px-Fernando_Muslera_2018.jpg",
        bio: "Uruguay's goalkeeper, currently playing for Galatasaray, known for his shot-stopping ability."
      },
      {
        id: 47,
        name: "Diego God铆n",
        position: "Defender",
        number: 3,
        age: 36,
        country: "Uruguay",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Diego_God%C3%ADn_2018.jpg/200px-Diego_God%C3%ADn_2018.jpg",
        bio: "Uruguay's center-back, currently playing for V茅lez Sarsfield, known for his defensive solidity and leadership."
      },
      {
        id: 48,
        name: "Federico Valverde",
        position: "Midfielder",
        number: 5,
        age: 24,
        country: "Uruguay",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Federico_Valverde_2022.jpg/200px-Federico_Valverde_2022.jpg",
        bio: "Uruguay's midfielder, currently playing for Real Madrid, known for his energy and passing ability."
      },
      {
        id: 49,
        name: "Edinson Cavani",
        position: "Forward",
        number: 9,
        age: 36,
        country: "Uruguay",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Edinson_Cavani_2022.jpg/200px-Edinson_Cavani_2022.jpg",
        bio: "Uruguay's forward, currently playing for Valencia, known for his goal-scoring ability."
      },
      {
        id: 50,
        name: "Luis Su谩rez",
        position: "Forward",
        number: 9,
        age: 36,
        country: "Uruguay",
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Luis_Su%C3%A1rez_2022.jpg/200px-Luis_Su%C3%A1rez_2022.jpg",
        bio: "Uruguay's forward, currently playing for Inter Miami, known for his goal-scoring ability and creativity."
      }
    ]
  },
  // Additional 38 teams to complete 48 teams for 2026 FIFA World Cup
  {
    id: 11,
    name: "Italy",
    country: "Italy",
    flag: "it",
    fifaRanking: 9,
    worldCupTitles: 4,
    description: "The Italy national football team is one of the most successful national teams in the world, having won the World Cup four times and renowned for their defensive excellence.",
    history: "Italy won the World Cup in 1934, 1938, 1982, and 2006. They have a rich footballing history and are known for their defensive style of play.",
    style: "Italian football is characterized by defensive solidity, tactical discipline, and counter-attacking prowess.",
    players: [
      { id: 51, name: "Gianluigi Donnarumma", position: "Goalkeeper", number: 1, age: 25, country: "Italy", photo: "", bio: "Italy's captain and first-choice goalkeeper." },
      { id: 52, name: "Alessandro Bastoni", position: "Defender", number: 3, age: 25, country: "Italy", photo: "", bio: "Italy's center-back." },
      { id: 53, name: "Nicol貌 Barella", position: "Midfielder", number: 8, age: 27, country: "Italy", photo: "", bio: "Italy's midfielder." },
      { id: 54, name: "Federico Chiesa", position: "Forward", number: 10, age: 26, country: "Italy", photo: "", bio: "Italy's forward." },
      { id: 55, name: "Giacomo Raspadori", position: "Forward", number: 9, age: 24, country: "Italy", photo: "", bio: "Italy's young forward." }
    ]
  },
  {
    id: 12,
    name: "Portugal",
    country: "Portugal",
    flag: "pt",
    fifaRanking: 7,
    worldCupTitles: 0,
    description: "The Portugal national football team has emerged as a major force in world football, winning the European Championship in 2016.",
    history: "Portugal's golden generation has brought unprecedented success, with Cristiano Ronaldo leading the team to their first major trophy in 2016.",
    style: "Portuguese football is characterized by technical skill, attacking flair, and tactical flexibility.",
    players: [
      { id: 56, name: "Diogo Costa", position: "Goalkeeper", number: 1, age: 25, country: "Portugal", photo: "", bio: "Portugal's first-choice goalkeeper." },
      { id: 57, name: "Ruben Dias", position: "Defender", number: 4, age: 27, country: "Portugal", photo: "", bio: "Portugal's center-back." },
      { id: 58, name: "Bruno Fernandes", position: "Midfielder", number: 8, age: 29, country: "Portugal", photo: "", bio: "Portugal's midfielder." },
      { id: 59, name: "Cristiano Ronaldo", position: "Forward", number: 7, age: 39, country: "Portugal", photo: "", bio: "Portugal's legendary captain." },
      { id: 60, name: "Joao Felix", position: "Forward", number: 11, age: 25, country: "Portugal", photo: "", bio: "Portugal's young forward." }
    ]
  },
  {
    id: 13,
    name: "Denmark",
    country: "Denmark",
    flag: "dk",
    fifaRanking: 19,
    worldCupTitles: 0,
    description: "The Denmark national football team has consistently performed well in international tournaments, winning the European Championship in 1992.",
    history: "Denmark's greatest achievement came in 1992 when they won the European Championship.",
    style: "Danish football is characterized by teamwork, tactical discipline, and physicality.",
    players: [
      { id: 61, name: "Kasper Schmeichel", position: "Goalkeeper", number: 1, age: 37, country: "Denmark", photo: "", bio: "Denmark's experienced goalkeeper." },
      { id: 62, name: "Simon Kjaer", position: "Defender", number: 4, age: 35, country: "Denmark", photo: "", bio: "Denmark's captain." },
      { id: 63, name: "Christian Eriksen", position: "Midfielder", number: 10, age: 32, country: "Denmark", photo: "", bio: "Denmark's playmaker." },
      { id: 64, name: "Pierre-Emile H酶jbjerg", position: "Midfielder", number: 8, age: 28, country: "Denmark", photo: "", bio: "Denmark's midfielder." },
      { id: 65, name: "Rasmus H酶jlund", position: "Forward", number: 9, age: 21, country: "Denmark", photo: "", bio: "Denmark's young forward." }
    ]
  },
  {
    id: 14,
    name: "Switzerland",
    country: "Switzerland",
    flag: "ch",
    fifaRanking: 17,
    worldCupTitles: 0,
    description: "The Switzerland national football team has consistently qualified for major tournaments and is known for their organized defensive play.",
    history: "Switzerland has become a regular participant in World Cups and European Championships.",
    style: "Swiss football is characterized by defensive organization and tactical discipline.",
    players: [
      { id: 66, name: "Yann Sommer", position: "Goalkeeper", number: 1, age: 35, country: "Switzerland", photo: "", bio: "Switzerland's experienced goalkeeper." },
      { id: 67, name: "Manuel Akanji", position: "Defender", number: 5, age: 28, country: "Switzerland", photo: "", bio: "Switzerland's center-back." },
      { id: 68, name: "Granit Xhaka", position: "Midfielder", number: 10, age: 31, country: "Switzerland", photo: "", bio: "Switzerland's captain." },
      { id: 69, name: "Denis Zakaria", position: "Midfielder", number: 6, age: 27, country: "Switzerland", photo: "", bio: "Switzerland's midfielder." },
      { id: 70, name: "Breel Embolo", position: "Forward", number: 9, age: 27, country: "Switzerland", photo: "", bio: "Switzerland's forward." }
    ]
  },
  {
    id: 15,
    name: "Poland",
    country: "Poland",
    flag: "pl",
    fifaRanking: 28,
    worldCupTitles: 0,
    description: "The Poland national football team has produced some of the world's greatest strikers, including Robert Lewandowski.",
    history: "Poland achieved their best World Cup finishes in 1974 and 1982, finishing third.",
    style: "Polish football is characterized by technical ability and attacking prowess.",
    players: [
      { id: 71, name: "Wojciech Szcz臋sny", position: "Goalkeeper", number: 1, age: 34, country: "Poland", photo: "", bio: "Poland's experienced goalkeeper." },
      { id: 72, name: "Jan Bednarek", position: "Defender", number: 5, age: 28, country: "Poland", photo: "", bio: "Poland's center-back." },
      { id: 73, name: "Piotr Zieli艅ski", position: "Midfielder", number: 10, age: 29, country: "Poland", photo: "", bio: "Poland's midfielder." },
      { id: 74, name: "Robert Lewandowski", position: "Forward", number: 9, age: 35, country: "Poland", photo: "", bio: "Poland's legendary striker." },
      { id: 75, name: "Arkadiusz Milik", position: "Forward", number: 7, age: 30, country: "Poland", photo: "", bio: "Poland's forward." }
    ]
  },
  {
    id: 16,
    name: "Sweden",
    country: "Sweden",
    flag: "se",
    fifaRanking: 27,
    worldCupTitles: 0,
    description: "The Sweden national football team has a strong footballing tradition.",
    history: "Sweden finished second in the 1958 World Cup and third in 1950 and 1994.",
    style: "Swedish football is characterized by physicality and teamwork.",
    players: [
      { id: 76, name: "Robin Olsen", position: "Goalkeeper", number: 1, age: 34, country: "Sweden", photo: "", bio: "Sweden's goalkeeper." },
      { id: 77, name: "Victor Lindel枚f", position: "Defender", number: 3, age: 29, country: "Sweden", photo: "", bio: "Sweden's center-back." },
      { id: 78, name: "Emil Forsberg", position: "Midfielder", number: 10, age: 32, country: "Sweden", photo: "", bio: "Sweden's midfielder." },
      { id: 79, name: "Dejan Kulusevski", position: "Forward", number: 21, age: 24, country: "Sweden", photo: "", bio: "Sweden's forward." },
      { id: 80, name: "Alexander Isak", position: "Forward", number: 9, age: 24, country: "Sweden", photo: "", bio: "Sweden's forward." }
    ]
  },
  {
    id: 17,
    name: "Colombia",
    country: "Colombia",
    flag: "co",
    fifaRanking: 12,
    worldCupTitles: 0,
    description: "The Colombia national football team has emerged as a major force in South American football.",
    history: "Colombia's best World Cup performance came in 2014 when they reached the quarter-finals.",
    style: "Colombian football is characterized by technical skill and attacking flair.",
    players: [
      { id: 81, name: "David Ospina", position: "Goalkeeper", number: 1, age: 35, country: "Colombia", photo: "", bio: "Colombia's experienced goalkeeper." },
      { id: 82, name: "Davinson Sanchez", position: "Defender", number: 3, age: 27, country: "Colombia", photo: "", bio: "Colombia's center-back." },
      { id: 83, name: "James Rodriguez", position: "Midfielder", number: 10, age: 32, country: "Colombia", photo: "", bio: "Colombia's playmaker." },
      { id: 84, name: "Juan Cuadrado", position: "Midfielder", number: 11, age: 35, country: "Colombia", photo: "", bio: "Colombia's midfielder." },
      { id: 85, name: "Luis Diaz", position: "Forward", number: 7, age: 27, country: "Colombia", photo: "", bio: "Colombia's forward." }
    ]
  },
  {
    id: 18,
    name: "Mexico",
    country: "Mexico",
    flag: "mx",
    fifaRanking: 14,
    worldCupTitles: 0,
    description: "The Mexico national football team is one of the most successful teams in CONCACAF history.",
    history: "Mexico has qualified for more World Cups than any other team from the region.",
    style: "Mexican football is characterized by technical ability and passion.",
    players: [
      { id: 86, name: "Guillermo Ochoa", position: "Goalkeeper", number: 13, age: 38, country: "Mexico", photo: "", bio: "Mexico's legendary goalkeeper." },
      { id: 87, name: "Cesar Montes", position: "Defender", number: 3, age: 27, country: "Mexico", photo: "", bio: "Mexico's center-back." },
      { id: 88, name: "Edson Alvarez", position: "Midfielder", number: 4, age: 26, country: "Mexico", photo: "", bio: "Mexico's midfielder." },
      { id: 89, name: "Hirving Lozano", position: "Forward", number: 22, age: 28, country: "Mexico", photo: "", bio: "Mexico's forward." },
      { id: 90, name: "Santiago Gimenez", position: "Forward", number: 9, age: 23, country: "Mexico", photo: "", bio: "Mexico's young forward." }
    ]
  },
  {
    id: 19,
    name: "United States",
    country: "United States",
    flag: "us",
    fifaRanking: 11,
    worldCupTitles: 0,
    description: "The United States national football team has emerged as a major force in CONCACAF.",
    history: "The United States will co-host the 2026 World Cup.",
    style: "American football is characterized by athleticism and physicality.",
    players: [
      { id: 91, name: "Matt Turner", position: "Goalkeeper", number: 1, age: 29, country: "United States", photo: "", bio: "US goalkeeper." },
      { id: 92, name: "Chris Richards", position: "Defender", number: 3, age: 24, country: "United States", photo: "", bio: "US center-back." },
      { id: 93, name: "Tyler Adams", position: "Midfielder", number: 4, age: 25, country: "United States", photo: "", bio: "US captain." },
      { id: 94, name: "Christian Pulisic", position: "Forward", number: 10, age: 25, country: "United States", photo: "", bio: "US star forward." },
      { id: 95, name: "Giovanni Reyna", position: "Forward", number: 7, age: 21, country: "United States", photo: "", bio: "US young forward." }
    ]
  },
  {
    id: 20,
    name: "Canada",
    country: "Canada",
    flag: "ca",
    fifaRanking: 48,
    worldCupTitles: 0,
    description: "The Canada national football team has emerged as a competitive force in CONCACAF.",
    history: "Canada will co-host the 2026 World Cup.",
    style: "Canadian football is characterized by athleticism and teamwork.",
    players: [
      { id: 96, name: "Milan Borjan", position: "Goalkeeper", number: 1, age: 36, country: "Canada", photo: "", bio: "Canada's goalkeeper." },
      { id: 97, name: "Alphonso Davies", position: "Defender", number: 19, age: 23, country: "Canada", photo: "", bio: "Canada's superstar." },
      { id: 98, name: "Stephen Eust谩quio", position: "Midfielder", number: 8, age: 27, country: "Canada", photo: "", bio: "Canada's midfielder." },
      { id: 99, name: "Jonathan David", position: "Forward", number: 9, age: 24, country: "Canada", photo: "", bio: "Canada's forward." },
      { id: 100, name: "Cyle Larin", position: "Forward", number: 10, age: 29, country: "Canada", photo: "", bio: "Canada's forward." }
    ]
  },
  {
    id: 21,
    name: "Costa Rica",
    country: "Costa Rica",
    flag: "cr",
    fifaRanking: 51,
    worldCupTitles: 0,
    description: "The Costa Rica national football team reached the quarter-finals in 2014.",
    history: "Costa Rica's best World Cup performance came in 2014.",
    style: "Costa Rican football is characterized by tactical discipline.",
    players: [
      { id: 101, name: "Keylor Navas", position: "Goalkeeper", number: 1, age: 37, country: "Costa Rica", photo: "", bio: "Costa Rica's legendary goalkeeper." },
      { id: 102, name: "脫scar Duarte", position: "Defender", number: 3, age: 35, country: "Costa Rica", photo: "", bio: "Costa Rica's defender." },
      { id: 103, name: "Celso Borges", position: "Midfielder", number: 8, age: 36, country: "Costa Rica", photo: "", bio: "Costa Rica's midfielder." },
      { id: 104, name: "Bryan Ruiz", position: "Midfielder", number: 10, age: 38, country: "Costa Rica", photo: "", bio: "Costa Rica's midfielder." },
      { id: 105, name: "Joel Campbell", position: "Forward", number: 9, age: 31, country: "Costa Rica", photo: "", bio: "Costa Rica's forward." }
    ]
  },
  {
    id: 22,
    name: "Panama",
    country: "Panama",
    flag: "pa",
    fifaRanking: 38,
    worldCupTitles: 0,
    description: "The Panama national football team made their World Cup debut in 2018.",
    history: "Panama qualified for their first World Cup in 2018.",
    style: "Panamanian football is characterized by physicality.",
    players: [
      { id: 106, name: "Jaime Penedo", position: "Goalkeeper", number: 1, age: 42, country: "Panama", photo: "", bio: "Panama's goalkeeper." },
      { id: 107, name: "Rom谩n Torres", position: "Defender", number: 5, age: 38, country: "Panama", photo: "", bio: "Panama's captain." },
      { id: 108, name: "Anibal Godoy", position: "Midfielder", number: 8, age: 34, country: "Panama", photo: "", bio: "Panama's midfielder." },
      { id: 109, name: "Alberto Quintero", position: "Midfielder", number: 10, age: 36, country: "Panama", photo: "", bio: "Panama's midfielder." },
      { id: 110, name: "Blas Perez", position: "Forward", number: 9, age: 43, country: "Panama", photo: "", bio: "Panama's forward." }
    ]
  },
  {
    id: 23,
    name: "Jamaica",
    country: "Jamaica",
    flag: "jm",
    fifaRanking: 55,
    worldCupTitles: 0,
    description: "The Jamaica national football team, known as the Reggae Boyz.",
    history: "Jamaica qualified for the 1998 World Cup.",
    style: "Jamaican football is characterized by athleticism.",
    players: [
      { id: 111, name: "Andre Blake", position: "Goalkeeper", number: 1, age: 33, country: "Jamaica", photo: "", bio: "Jamaica's goalkeeper." },
      { id: 112, name: "Damion Lowe", position: "Defender", number: 3, age: 30, country: "Jamaica", photo: "", bio: "Jamaica's defender." },
      { id: 113, name: "Ravel Morrison", position: "Midfielder", number: 10, age: 31, country: "Jamaica", photo: "", bio: "Jamaica's midfielder." },
      { id: 114, name: "Leon Bailey", position: "Forward", number: 7, age: 26, country: "Jamaica", photo: "", bio: "Jamaica's forward." },
      { id: 115, name: "Michail Antonio", position: "Forward", number: 9, age: 34, country: "Jamaica", photo: "", bio: "Jamaica's forward." }
    ]
  },
  {
    id: 24,
    name: "Morocco",
    country: "Morocco",
    flag: "ma",
    fifaRanking: 13,
    worldCupTitles: 0,
    description: "The Morocco national football team reached the semi-finals of the 2022 World Cup.",
    history: "Morocco made history in 2022 by becoming the first African team to reach the semi-finals.",
    style: "Moroccan football is characterized by tactical discipline.",
    players: [
      { id: 116, name: "Yassine Bounou", position: "Goalkeeper", number: 1, age: 33, country: "Morocco", photo: "", bio: "Morocco's goalkeeper." },
      { id: 117, name: "Achraf Hakimi", position: "Defender", number: 2, age: 25, country: "Morocco", photo: "", bio: "Morocco's star defender." },
      { id: 118, name: "Sofyan Amrabat", position: "Midfielder", number: 4, age: 27, country: "Morocco", photo: "", bio: "Morocco's midfielder." },
      { id: 119, name: "Hakim Ziyech", position: "Forward", number: 7, age: 31, country: "Morocco", photo: "", bio: "Morocco's forward." },
      { id: 120, name: "Youssef En-Nesyri", position: "Forward", number: 9, age: 27, country: "Morocco", photo: "", bio: "Morocco's forward." }
    ]
  },
  {
    id: 25,
    name: "Senegal",
    country: "Senegal",
    flag: "sn",
    fifaRanking: 20,
    worldCupTitles: 0,
    description: "The Senegal national football team won the Africa Cup of Nations in 2021.",
    history: "Senegal won their first Africa Cup of Nations in 2021.",
    style: "Senegalese football is characterized by physicality.",
    players: [
      { id: 121, name: "脡douard Mendy", position: "Goalkeeper", number: 1, age: 32, country: "Senegal", photo: "", bio: "Senegal's goalkeeper." },
      { id: 122, name: "Kalidou Koulibaly", position: "Defender", number: 3, age: 33, country: "Senegal", photo: "", bio: "Senegal's captain." },
      { id: 123, name: "Idrissa Gueye", position: "Midfielder", number: 5, age: 34, country: "Senegal", photo: "", bio: "Senegal's midfielder." },
      { id: 124, name: "Sadio Mane", position: "Forward", number: 10, age: 32, country: "Senegal", photo: "", bio: "Senegal's star." },
      { id: 125, name: "Isma茂la Sarr", position: "Forward", number: 7, age: 26, country: "Senegal", photo: "", bio: "Senegal's forward." }
    ]
  },
  {
    id: 26,
    name: "Tunisia",
    country: "Tunisia",
    flag: "tn",
    fifaRanking: 41,
    worldCupTitles: 0,
    description: "The Tunisia national football team has qualified for multiple World Cups.",
    history: "Tunisia has a rich footballing history.",
    style: "Tunisian football is characterized by technical ability.",
    players: [
      { id: 126, name: "Aymen Dahmen", position: "Goalkeeper", number: 1, age: 27, country: "Tunisia", photo: "", bio: "Tunisia's goalkeeper." },
      { id: 127, name: "Yassine Meriah", position: "Defender", number: 4, age: 31, country: "Tunisia", photo: "", bio: "Tunisia's defender." },
      { id: 128, name: "Ellyes Skhiri", position: "Midfielder", number: 8, age: 29, country: "Tunisia", photo: "", bio: "Tunisia's midfielder." },
      { id: 129, name: "A茂ssa La茂douni", position: "Midfielder", number: 10, age: 27, country: "Tunisia", photo: "", bio: "Tunisia's midfielder." },
      { id: 130, name: "Youssef Msakni", position: "Forward", number: 7, age: 34, country: "Tunisia", photo: "", bio: "Tunisia's captain." }
    ]
  },
  {
    id: 27,
    name: "Nigeria",
    country: "Nigeria",
    flag: "ng",
    fifaRanking: 42,
    worldCupTitles: 0,
    description: "The Nigeria national football team, known as the Super Eagles.",
    history: "Nigeria has won the Africa Cup of Nations three times.",
    style: "Nigerian football is characterized by athleticism.",
    players: [
      { id: 131, name: "Stanley Nwabili", position: "Goalkeeper", number: 1, age: 27, country: "Nigeria", photo: "", bio: "Nigeria's goalkeeper." },
      { id: 132, name: "William Troost-Ekong", position: "Defender", number: 5, age: 30, country: "Nigeria", photo: "", bio: "Nigeria's captain." },
      { id: 133, name: "Wilfred Ndidi", position: "Midfielder", number: 8, age: 27, country: "Nigeria", photo: "", bio: "Nigeria's midfielder." },
      { id: 134, name: "Victor Osimhen", position: "Forward", number: 9, age: 25, country: "Nigeria", photo: "", bio: "Nigeria's star." },
      { id: 135, name: "Samuel Chukwueze", position: "Forward", number: 11, age: 25, country: "Nigeria", photo: "", bio: "Nigeria's forward." }
    ]
  },
  {
    id: 28,
    name: "Egypt",
    country: "Egypt",
    flag: "eg",
    fifaRanking: 36,
    worldCupTitles: 0,
    description: "The Egypt national football team has won the Africa Cup of Nations a record seven times.",
    history: "Egypt has won the Africa Cup of Nations a record seven times.",
    style: "Egyptian football is characterized by technical ability.",
    players: [
      { id: 136, name: "Mohamed El Shenawy", position: "Goalkeeper", number: 1, age: 35, country: "Egypt", photo: "", bio: "Egypt's goalkeeper." },
      { id: 137, name: "Ahmed Hegazi", position: "Defender", number: 6, age: 33, country: "Egypt", photo: "", bio: "Egypt's captain." },
      { id: 138, name: "Mohamed Elneny", position: "Midfielder", number: 8, age: 32, country: "Egypt", photo: "", bio: "Egypt's midfielder." },
      { id: 139, name: "Mohamed Salah", position: "Forward", number: 10, age: 32, country: "Egypt", photo: "", bio: "Egypt's superstar." },
      { id: 140, name: "Omar Marmoush", position: "Forward", number: 7, age: 25, country: "Egypt", photo: "", bio: "Egypt's forward." }
    ]
  },
  {
    id: 29,
    name: "Algeria",
    country: "Algeria",
    flag: "dz",
    fifaRanking: 34,
    worldCupTitles: 0,
    description: "The Algeria national football team won the Africa Cup of Nations in 2019.",
    history: "Algeria won the Africa Cup of Nations in 2019.",
    style: "Algerian football is characterized by technical ability.",
    players: [
      { id: 141, name: "Ra茂s M'Bolhi", position: "Goalkeeper", number: 1, age: 38, country: "Algeria", photo: "", bio: "Algeria's goalkeeper." },
      { id: 142, name: "A茂ssa Mandi", position: "Defender", number: 2, age: 32, country: "Algeria", photo: "", bio: "Algeria's defender." },
      { id: 143, name: "Sofiane Feghouli", position: "Midfielder", number: 10, age: 34, country: "Algeria", photo: "", bio: "Algeria's midfielder." },
      { id: 144, name: "Riyad Mahrez", position: "Forward", number: 7, age: 33, country: "Algeria", photo: "", bio: "Algeria's star." },
      { id: 145, name: "Islam Slimani", position: "Forward", number: 9, age: 36, country: "Algeria", photo: "", bio: "Algeria's forward." }
    ]
  },
  {
    id: 30,
    name: "Cameroon",
    country: "Cameroon",
    flag: "cm",
    fifaRanking: 51,
    worldCupTitles: 0,
    description: "The Cameroon national football team has won the Africa Cup of Nations five times.",
    history: "Cameroon has won the Africa Cup of Nations five times and reached the World Cup quarter-finals in 1990.",
    style: "Cameroonian football is characterized by physicality.",
    players: [
      { id: 146, name: "Andre Onana", position: "Goalkeeper", number: 1, age: 28, country: "Cameroon", photo: "", bio: "Cameroon's goalkeeper." },
      { id: 147, name: "Jean-Charles Castelletto", position: "Defender", number: 21, age: 29, country: "Cameroon", photo: "", bio: "Cameroon's defender." },
      { id: 148, name: "Andr茅-Frank Zambo Anguissa", position: "Midfielder", number: 8, age: 28, country: "Cameroon", photo: "", bio: "Cameroon's midfielder." },
      { id: 149, name: "Karl Toko Ekambi", position: "Forward", number: 12, age: 31, country: "Cameroon", photo: "", bio: "Cameroon's forward." },
      { id: 150, name: "Vincent Aboubakar", position: "Forward", number: 9, age: 32, country: "Cameroon", photo: "", bio: "Cameroon's captain." }
    ]
  },
  {
    id: 31,
    name: "Ghana",
    country: "Ghana",
    flag: "gh",
    fifaRanking: 68,
    worldCupTitles: 0,
    description: "The Ghana national football team has won the Africa Cup of Nations four times.",
    history: "Ghana has won the Africa Cup of Nations four times and reached the World Cup quarter-finals in 2010.",
    style: "Ghanaian football is characterized by technical ability.",
    players: [
      { id: 151, name: "Richard Ofori", position: "Goalkeeper", number: 1, age: 30, country: "Ghana", photo: "", bio: "Ghana's goalkeeper." },
      { id: 152, name: "Daniel Amartey", position: "Defender", number: 18, age: 29, country: "Ghana", photo: "", bio: "Ghana's defender." },
      { id: 153, name: "Thomas Partey", position: "Midfielder", number: 5, age: 30, country: "Ghana", photo: "", bio: "Ghana's midfielder." },
      { id: 154, name: "Mohammed Kudus", position: "Midfielder", number: 20, age: 23, country: "Ghana", photo: "", bio: "Ghana's young star." },
      { id: 155, name: "Jordan Ayew", position: "Forward", number: 9, age: 32, country: "Ghana", photo: "", bio: "Ghana's forward." }
    ]
  },
  {
    id: 32,
    name: "Ivory Coast",
    country: "Ivory Coast",
    flag: "ci",
    fifaRanking: 53,
    worldCupTitles: 0,
    description: "The Ivory Coast national football team won the Africa Cup of Nations in 2015 and 2023.",
    history: "Ivory Coast has won the Africa Cup of Nations three times.",
    style: "Ivorian football is characterized by physicality and skill.",
    players: [
      { id: 156, name: "Yahia Fofana", position: "Goalkeeper", number: 1, age: 24, country: "Ivory Coast", photo: "", bio: "Ivory Coast's goalkeeper." },
      { id: 157, name: "Serge Aurier", position: "Defender", number: 17, age: 31, country: "Ivory Coast", photo: "", bio: "Ivory Coast's captain." },
      { id: 158, name: "Franck Kessie", position: "Midfielder", number: 8, age: 27, country: "Ivory Coast", photo: "", bio: "Ivory Coast's midfielder." },
      { id: 159, name: "S茅bastien Haller", position: "Forward", number: 9, age: 29, country: "Ivory Coast", photo: "", bio: "Ivory Coast's forward." },
      { id: 160, name: "Nicolas P茅p茅", position: "Forward", number: 19, age: 29, country: "Ivory Coast", photo: "", bio: "Ivory Coast's forward." }
    ]
  },
  {
    id: 33,
    name: "Mali",
    country: "Mali",
    flag: "ml",
    fifaRanking: 58,
    worldCupTitles: 0,
    description: "The Mali national football team is one of the strongest teams in Africa.",
    history: "Mali has consistently performed well in the Africa Cup of Nations.",
    style: "Malian football is characterized by technical ability.",
    players: [
      { id: 161, name: "Djigui Diarra", position: "Goalkeeper", number: 1, age: 29, country: "Mali", photo: "", bio: "Mali's goalkeeper." },
      { id: 162, name: "Hamari Traore", position: "Defender", number: 2, age: 32, country: "Mali", photo: "", bio: "Mali's captain." },
      { id: 163, name: "Yves Bissouma", position: "Midfielder", number: 8, age: 27, country: "Mali", photo: "", bio: "Mali's midfielder." },
      { id: 164, name: "Amadou Haidara", position: "Midfielder", number: 6, age: 26, country: "Mali", photo: "", bio: "Mali's midfielder." },
      { id: 165, name: "S茅kou Ko茂ta", position: "Forward", number: 9, age: 28, country: "Mali", photo: "", bio: "Mali's forward." }
    ]
  },
  {
    id: 34,
    name: "Japan",
    country: "Japan",
    flag: "jp",
    fifaRanking: 18,
    worldCupTitles: 0,
    description: "The Japan national football team has won the AFC Asian Cup four times.",
    history: "Japan has become one of the strongest teams in Asia and regularly qualifies for the World Cup.",
    style: "Japanese football is characterized by technical ability and discipline.",
    players: [
      { id: 166, name: "Shuichi Gonda", position: "Goalkeeper", number: 1, age: 35, country: "Japan", photo: "", bio: "Japan's goalkeeper." },
      { id: 167, name: "Maya Yoshida", position: "Defender", number: 22, age: 35, country: "Japan", photo: "", bio: "Japan's captain." },
      { id: 168, name: "Wataru Endo", position: "Midfielder", number: 6, age: 31, country: "Japan", photo: "", bio: "Japan's midfielder." },
      { id: 169, name: "Daichi Kamada", position: "Midfielder", number: 10, age: 27, country: "Japan", photo: "", bio: "Japan's midfielder." },
      { id: 170, name: "Takefusa Kubo", position: "Forward", number: 20, age: 22, country: "Japan", photo: "", bio: "Japan's young star." }
    ]
  },
  {
    id: 35,
    name: "South Korea",
    country: "South Korea",
    flag: "kr",
    fifaRanking: 23,
    worldCupTitles: 0,
    description: "The South Korea national football team has won the AFC Asian Cup twice.",
    history: "South Korea reached the World Cup semi-finals in 2002 and continues to be a strong team in Asia.",
    style: "South Korean football is characterized by speed and discipline.",
    players: [
      { id: 171, name: "Kim Seung-gyu", position: "Goalkeeper", number: 1, age: 33, country: "South Korea", photo: "", bio: "South Korea's goalkeeper." },
      { id: 172, name: "Kim Min-jae", position: "Defender", number: 4, age: 27, country: "South Korea", photo: "", bio: "South Korea's defender." },
      { id: 173, name: "Son Heung-min", position: "Forward", number: 7, age: 31, country: "South Korea", photo: "", bio: "South Korea's captain and superstar." },
      { id: 174, name: "Lee Kang-in", position: "Midfielder", number: 10, age: 23, country: "South Korea", photo: "", bio: "South Korea's young star." },
      { id: 175, name: "Hwang Hee-chan", position: "Forward", number: 11, age: 28, country: "South Korea", photo: "", bio: "South Korea's forward." }
    ]
  },
  {
    id: 36,
    name: "Iran",
    country: "Iran",
    flag: "ir",
    fifaRanking: 21,
    worldCupTitles: 0,
    description: "The Iran national football team has won the AFC Asian Cup three times.",
    history: "Iran is one of the strongest teams in Asia and regularly qualifies for the World Cup.",
    style: "Iranian football is characterized by technical ability.",
    players: [
      { id: 176, name: "Alireza Beiranvand", position: "Goalkeeper", number: 1, age: 31, country: "Iran", photo: "", bio: "Iran's goalkeeper." },
      { id: 177, name: "Morteza Pouraliganji", position: "Defender", number: 8, age: 32, country: "Iran", photo: "", bio: "Iran's defender." },
      { id: 178, name: "Sardar Azmoun", position: "Forward", number: 20, age: 29, country: "Iran", photo: "", bio: "Iran's star forward." },
      { id: 179, name: "Mehdi Taremi", position: "Forward", number: 9, age: 31, country: "Iran", photo: "", bio: "Iran's forward." },
      { id: 180, name: "Alireza Jahanbakhsh", position: "Forward", number: 7, age: 30, country: "Iran", photo: "", bio: "Iran's forward." }
    ]
  },
  {
    id: 37,
    name: "Australia",
    country: "Australia",
    flag: "au",
    fifaRanking: 24,
    worldCupTitles: 0,
    description: "The Australia national football team won the AFC Asian Cup in 2015.",
    history: "Australia joined the AFC in 2006 and won the Asian Cup in 2015.",
    style: "Australian football is characterized by physicality.",
    players: [
      { id: 181, name: "Mathew Ryan", position: "Goalkeeper", number: 1, age: 32, country: "Australia", photo: "", bio: "Australia's goalkeeper." },
      { id: 182, name: "Harry Souttar", position: "Defender", number: 4, age: 25, country: "Australia", photo: "", bio: "Australia's defender." },
      { id: 183, name: "Jackson Irvine", position: "Midfielder", number: 10, age: 31, country: "Australia", photo: "", bio: "Australia's midfielder." },
      { id: 184, name: "Mathew Leckie", position: "Forward", number: 7, age: 33, country: "Australia", photo: "", bio: "Australia's forward." },
      { id: 185, name: "Mitchell Duke", position: "Forward", number: 9, age: 33, country: "Australia", photo: "", bio: "Australia's forward." }
    ]
  },
  {
    id: 38,
    name: "Saudi Arabia",
    country: "Saudi Arabia",
    flag: "sa",
    fifaRanking: 56,
    worldCupTitles: 0,
    description: "The Saudi Arabia national football team has won the AFC Asian Cup three times.",
    history: "Saudi Arabia has a strong footballing tradition in Asia.",
    style: "Saudi Arabian football is characterized by technical ability.",
    players: [
      { id: 186, name: "Mohammed Al-Owais", position: "Goalkeeper", number: 1, age: 32, country: "Saudi Arabia", photo: "", bio: "Saudi Arabia's goalkeeper." },
      { id: 187, name: "Yasser Al-Shahrani", position: "Defender", number: 13, age: 32, country: "Saudi Arabia", photo: "", bio: "Saudi Arabia's defender." },
      { id: 188, name: "Salman Al-Faraj", position: "Midfielder", number: 7, age: 34, country: "Saudi Arabia", photo: "", bio: "Saudi Arabia's captain." },
      { id: 189, name: "Salem Al-Dawsari", position: "Forward", number: 10, age: 32, country: "Saudi Arabia", photo: "", bio: "Saudi Arabia's forward." },
      { id: 190, name: "Firas Al-Buraikan", position: "Forward", number: 9, age: 23, country: "Saudi Arabia", photo: "", bio: "Saudi Arabia's forward." }
    ]
  },
  {
    id: 39,
    name: "Qatar",
    country: "Qatar",
    flag: "qa",
    fifaRanking: 58,
    worldCupTitles: 0,
    description: "The Qatar national football team won the AFC Asian Cup in 2019.",
    history: "Qatar won the Asian Cup in 2019 and hosted the 2022 World Cup.",
    style: "Qatari football is characterized by technical ability.",
    players: [
      { id: 191, name: "Saad Al-Sheeb", position: "Goalkeeper", number: 1, age: 33, country: "Qatar", photo: "", bio: "Qatar's goalkeeper." },
      { id: 192, name: "Boualem Khoukhi", position: "Defender", number: 16, age: 33, country: "Qatar", photo: "", bio: "Qatar's defender." },
      { id: 193, name: "Hassan Al-Haydos", position: "Midfielder", number: 10, age: 33, country: "Qatar", photo: "", bio: "Qatar's captain." },
      { id: 194, name: "Akram Afif", position: "Forward", number: 11, age: 27, country: "Qatar", photo: "", bio: "Qatar's forward." },
      { id: 195, name: "Almoez Ali", position: "Forward", number: 19, age: 28, country: "Qatar", photo: "", bio: "Qatar's forward." }
    ]
  },
  {
    id: 40,
    name: "Uzbekistan",
    country: "Uzbekistan",
    flag: "uz",
    fifaRanking: 68,
    worldCupTitles: 0,
    description: "The Uzbekistan national football team is one of the strongest teams in Central Asia.",
    history: "Uzbekistan has consistently performed well in Asian competitions.",
    style: "Uzbek football is characterized by technical ability.",
    players: [
      { id: 196, name: "Utkir Yusupov", position: "Goalkeeper", number: 1, age: 31, country: "Uzbekistan", photo: "", bio: "Uzbekistan's goalkeeper." },
      { id: 197, name: "Farrukh Sayfiev", position: "Defender", number: 4, age: 30, country: "Uzbekistan", photo: "", bio: "Uzbekistan's defender." },
      { id: 198, name: "Jaloliddin Masharipov", position: "Midfielder", number: 10, age: 30, country: "Uzbekistan", photo: "", bio: "Uzbekistan's midfielder." },
      { id: 199, name: "Eldor Shomurodov", position: "Forward", number: 9, age: 28, country: "Uzbekistan", photo: "", bio: "Uzbekistan's forward." },
      { id: 200, name: "Igor Sergeev", position: "Forward", number: 11, age: 30, country: "Uzbekistan", photo: "", bio: "Uzbekistan's forward." }
    ]
  },
  {
    id: 41,
    name: "Iraq",
    country: "Iraq",
    flag: "iq",
    fifaRanking: 63,
    worldCupTitles: 0,
    description: "The Iraq national football team won the AFC Asian Cup in 2007.",
    history: "Iraq won the Asian Cup in 2007 in a historic victory.",
    style: "Iraqi football is characterized by passion.",
    players: [
      { id: 201, name: "Jalal Hassan", position: "Goalkeeper", number: 1, age: 33, country: "Iraq", photo: "", bio: "Iraq's goalkeeper." },
      { id: 202, name: "Ali Adnan", position: "Defender", number: 6, age: 31, country: "Iraq", photo: "", bio: "Iraq's defender." },
      { id: 203, name: "Amjad Attwan", position: "Midfielder", number: 8, age: 28, country: "Iraq", photo: "", bio: "Iraq's midfielder." },
      { id: 204, name: "Mohanad Ali", position: "Forward", number: 10, age: 23, country: "Iraq", photo: "", bio: "Iraq's forward." },
      { id: 205, name: "Aymen Hussein", position: "Forward", number: 9, age: 28, country: "Iraq", photo: "", bio: "Iraq's forward." }
    ]
  },
  {
    id: 42,
    name: "New Zealand",
    country: "New Zealand",
    flag: "nz",
    fifaRanking: 104,
    worldCupTitles: 0,
    description: "The New Zealand national football team has qualified for the World Cup twice.",
    history: "New Zealand qualified for the World Cup in 1982 and 2010.",
    style: "New Zealand football is characterized by physicality.",
    players: [
      { id: 206, name: "Max Crocombe", position: "Goalkeeper", number: 1, age: 30, country: "New Zealand", photo: "", bio: "New Zealand's goalkeeper." },
      { id: 207, name: "Michael Boxall", position: "Defender", number: 4, age: 35, country: "New Zealand", photo: "", bio: "New Zealand's defender." },
      { id: 208, name: "Joe Bell", position: "Midfielder", number: 6, age: 25, country: "New Zealand", photo: "", bio: "New Zealand's midfielder." },
      { id: 209, name: "Chris Wood", position: "Forward", number: 9, age: 32, country: "New Zealand", photo: "", bio: "New Zealand's captain and star." },
      { id: 210, name: "Marco Rojas", position: "Forward", number: 7, age: 33, country: "New Zealand", photo: "", bio: "New Zealand's forward." }
    ]
  },
  {
    id: 43,
    name: "Ecuador",
    country: "Ecuador",
    flag: "ec",
    fifaRanking: 31,
    worldCupTitles: 0,
    description: "The Ecuador national football team has become a regular World Cup participant.",
    history: "Ecuador has qualified for multiple World Cups.",
    style: "Ecuadorian football is characterized by physicality.",
    players: [
      { id: 211, name: "Hernan Galindez", position: "Goalkeeper", number: 1, age: 36, country: "Ecuador", photo: "", bio: "Ecuador's goalkeeper." },
      { id: 212, name: "Piero Hincapi茅", position: "Defender", number: 3, age: 22, country: "Ecuador", photo: "", bio: "Ecuador's defender." },
      { id: 213, name: "Mois茅s Caicedo", position: "Midfielder", number: 8, age: 22, country: "Ecuador", photo: "", bio: "Ecuador's midfielder." },
      { id: 214, name: "Enner Valencia", position: "Forward", number: 9, age: 34, country: "Ecuador", photo: "", bio: "Ecuador's captain." },
      { id: 215, name: "Pervis Estupi帽谩n", position: "Defender", number: 7, age: 26, country: "Ecuador", photo: "", bio: "Ecuador's defender." }
    ]
  },
  {
    id: 44,
    name: "Chile",
    country: "Chile",
    flag: "cl",
    fifaRanking: 42,
    worldCupTitles: 0,
    description: "The Chile national football team won the Copa America in 2015 and 2016.",
    history: "Chile won back-to-back Copa America titles.",
    style: "Chilean football is characterized by high-intensity pressing.",
    players: [
      { id: 216, name: "Claudio Bravo", position: "Goalkeeper", number: 1, age: 41, country: "Chile", photo: "", bio: "Chile's captain." },
      { id: 217, name: "Gary Medel", position: "Defender", number: 17, age: 36, country: "Chile", photo: "", bio: "Chile's defender." },
      { id: 218, name: "Arturo Vidal", position: "Midfielder", number: 8, age: 36, country: "Chile", photo: "", bio: "Chile's midfielder." },
      { id: 219, name: "Alexis Sanchez", position: "Forward", number: 7, age: 35, country: "Chile", photo: "", bio: "Chile's forward." },
      { id: 220, name: "Eduardo Vargas", position: "Forward", number: 11, age: 34, country: "Chile", photo: "", bio: "Chile's forward." }
    ]
  },
  {
    id: 45,
    name: "Paraguay",
    country: "Paraguay",
    flag: "py",
    fifaRanking: 48,
    worldCupTitles: 0,
    description: "The Paraguay national football team has reached the World Cup quarter-finals.",
    history: "Paraguay has a strong footballing tradition.",
    style: "Paraguayan football is characterized by technical skill.",
    players: [
      { id: 221, name: "Antony Silva", position: "Goalkeeper", number: 1, age: 39, country: "Paraguay", photo: "", bio: "Paraguay's goalkeeper." },
      { id: 222, name: "Gustavo G贸mez", position: "Defender", number: 3, age: 31, country: "Paraguay", photo: "", bio: "Paraguay's captain." },
      { id: 223, name: "Miguel Almiron", position: "Midfielder", number: 10, age: 30, country: "Paraguay", photo: "", bio: "Paraguay's midfielder." },
      { id: 224, name: "Math铆as Villasanti", position: "Midfielder", number: 8, age: 27, country: "Paraguay", photo: "", bio: "Paraguay's midfielder." },
      { id: 225, name: "Antonio Sanabria", position: "Forward", number: 9, age: 28, country: "Paraguay", photo: "", bio: "Paraguay's forward." }
    ]
  },
  {
    id: 46,
    name: "Peru",
    country: "Peru",
    flag: "pe",
    fifaRanking: 35,
    worldCupTitles: 0,
    description: "The Peru national football team has won the Copa America twice.",
    history: "Peru has a rich footballing history.",
    style: "Peruvian football is characterized by technical ability.",
    players: [
      { id: 226, name: "Pedro Gallese", position: "Goalkeeper", number: 1, age: 34, country: "Peru", photo: "", bio: "Peru's captain." },
      { id: 227, name: "Luis Abram", position: "Defender", number: 4, age: 28, country: "Peru", photo: "", bio: "Peru's defender." },
      { id: 228, name: "Renato Tapia", position: "Midfielder", number: 8, age: 28, country: "Peru", photo: "", bio: "Peru's midfielder." },
      { id: 229, name: "Andr茅 Carrillo", position: "Forward", number: 7, age: 33, country: "Peru", photo: "", bio: "Peru's forward." },
      { id: 230, name: "Paolo Guerrero", position: "Forward", number: 9, age: 40, country: "Peru", photo: "", bio: "Peru's legendary forward." }
    ]
  },
  {
    id: 47,
    name: "Venezuela",
    country: "Venezuela",
    flag: "ve",
    fifaRanking: 52,
    worldCupTitles: 0,
    description: "The Venezuela national football team is working towards their first World Cup qualification.",
    history: "Venezuela continues to develop their football program.",
    style: "Venezuelan football is characterized by technical ability.",
    players: [
      { id: 231, name: "Wuilker Far铆帽ez", position: "Goalkeeper", number: 1, age: 26, country: "Venezuela", photo: "", bio: "Venezuela's goalkeeper." },
      { id: 232, name: "Yordan Osorio", position: "Defender", number: 3, age: 29, country: "Venezuela", photo: "", bio: "Venezuela's defender." },
      { id: 233, name: "Tomas Rincon", position: "Midfielder", number: 8, age: 36, country: "Venezuela", photo: "", bio: "Venezuela's captain." },
      { id: 234, name: "Josef Martinez", position: "Forward", number: 7, age: 31, country: "Venezuela", photo: "", bio: "Venezuela's forward." },
      { id: 235, name: "Salomon Rondon", position: "Forward", number: 9, age: 34, country: "Venezuela", photo: "", bio: "Venezuela's forward." }
    ]
  },
  {
    id: 48,
    name: "Bolivia",
    country: "Bolivia",
    flag: "bo",
    fifaRanking: 83,
    worldCupTitles: 0,
    description: "The Bolivia national football team has qualified for the World Cup three times.",
    history: "Bolivia has a footballing tradition and benefits from high-altitude home advantage.",
    style: "Bolivian football is characterized by technical ability.",
    players: [
      { id: 236, name: "Carlos Lampe", position: "Goalkeeper", number: 1, age: 37, country: "Bolivia", photo: "", bio: "Bolivia's goalkeeper." },
      { id: 237, name: "Luis Haquin", position: "Defender", number: 4, age: 28, country: "Bolivia", photo: "", bio: "Bolivia's defender." },
      { id: 238, name: "Leonel Justiniano", position: "Midfielder", number: 8, age: 31, country: "Bolivia", photo: "", bio: "Bolivia's midfielder." },
      { id: 239, name: "Marcelo Martins", position: "Forward", number: 9, age: 31, country: "Bolivia", photo: "", bio: "Bolivia's captain." },
      { id: 240, name: "Ramiro Vaca", position: "Forward", number: 10, age: 25, country: "Bolivia", photo: "", bio: "Bolivia's forward." }
    ]
  }
];

export const worldCupEditions: WorldCupEdition[] = [
  {
    year: 2022,
    host: "Qatar",
    champion: "Argentina",
    runnerUp: "France",
    thirdPlace: "Croatia",
    fourthPlace: "Morocco",
    teams: 32,
    matches: 64,
    goals: 172
  },
  {
    year: 2018,
    host: "Russia",
    champion: "France",
    runnerUp: "Croatia",
    thirdPlace: "Belgium",
    fourthPlace: "England",
    teams: 32,
    matches: 64,
    goals: 169
  },
  {
    year: 2014,
    host: "Brazil",
    champion: "Germany",
    runnerUp: "Argentina",
    thirdPlace: "Netherlands",
    fourthPlace: "Brazil",
    teams: 32,
    matches: 64,
    goals: 171
  },
  {
    year: 2010,
    host: "South Africa",
    champion: "Spain",
    runnerUp: "Netherlands",
    thirdPlace: "Germany",
    fourthPlace: "Uruguay",
    teams: 32,
    matches: 64,
    goals: 145
  },
  {
    year: 2006,
    host: "Germany",
    champion: "Italy",
    runnerUp: "France",
    thirdPlace: "Germany",
    fourthPlace: "Portugal",
    teams: 32,
    matches: 64,
    goals: 147
  },
  {
    year: 2002,
    host: "South Korea & Japan",
    champion: "Brazil",
    runnerUp: "Germany",
    thirdPlace: "Turkey",
    fourthPlace: "South Korea",
    teams: 32,
    matches: 64,
    goals: 161
  },
  {
    year: 1998,
    host: "France",
    champion: "France",
    runnerUp: "Brazil",
    thirdPlace: "Croatia",
    fourthPlace: "Netherlands",
    teams: 32,
    matches: 64,
    goals: 171
  },
  {
    year: 1994,
    host: "United States",
    champion: "Brazil",
    runnerUp: "Italy",
    thirdPlace: "Sweden",
    fourthPlace: "Bulgaria",
    teams: 24,
    matches: 52,
    goals: 141
  },
  {
    year: 1990,
    host: "Italy",
    champion: "Germany",
    runnerUp: "Argentina",
    thirdPlace: "Italy",
    fourthPlace: "England",
    teams: 24,
    matches: 52,
    goals: 115
  },
  {
    year: 1986,
    host: "Mexico",
    champion: "Argentina",
    runnerUp: "West Germany",
    thirdPlace: "France",
    fourthPlace: "Belgium",
    teams: 24,
    matches: 52,
    goals: 132
  },
  {
    year: 1982,
    host: "Spain",
    champion: "Italy",
    runnerUp: "West Germany",
    thirdPlace: "Poland",
    fourthPlace: "France",
    teams: 24,
    matches: 52,
    goals: 146
  },
  {
    year: 1978,
    host: "Argentina",
    champion: "Argentina",
    runnerUp: "Netherlands",
    thirdPlace: "Brazil",
    fourthPlace: "Italy",
    teams: 16,
    matches: 38,
    goals: 102
  },
  {
    year: 1974,
    host: "West Germany",
    champion: "West Germany",
    runnerUp: "Netherlands",
    thirdPlace: "Poland",
    fourthPlace: "Brazil",
    teams: 16,
    matches: 38,
    goals: 97
  },
  {
    year: 1970,
    host: "Mexico",
    champion: "Brazil",
    runnerUp: "Italy",
    thirdPlace: "West Germany",
    fourthPlace: "Uruguay",
    teams: 16,
    matches: 32,
    goals: 95
  },
  {
    year: 1966,
    host: "England",
    champion: "England",
    runnerUp: "West Germany",
    thirdPlace: "Portugal",
    fourthPlace: "Soviet Union",
    teams: 16,
    matches: 32,
    goals: 89
  },
  {
    year: 1962,
    host: "Chile",
    champion: "Brazil",
    runnerUp: "Czechoslovakia",
    thirdPlace: "Chile",
    fourthPlace: "Yugoslavia",
    teams: 16,
    matches: 32,
    goals: 89
  },
  {
    year: 1958,
    host: "Sweden",
    champion: "Brazil",
    runnerUp: "Sweden",
    thirdPlace: "France",
    fourthPlace: "West Germany",
    teams: 16,
    matches: 35,
    goals: 126
  },
  {
    year: 1954,
    host: "Switzerland",
    champion: "West Germany",
    runnerUp: "Hungary",
    thirdPlace: "Austria",
    fourthPlace: "Uruguay",
    teams: 16,
    matches: 26,
    goals: 140
  },
  {
    year: 1950,
    host: "Brazil",
    champion: "Uruguay",
    runnerUp: "Brazil",
    thirdPlace: "Sweden",
    fourthPlace: "Spain",
    teams: 13,
    matches: 22,
    goals: 88
  },
  {
    year: 1938,
    host: "France",
    champion: "Italy",
    runnerUp: "Hungary",
    thirdPlace: "Brazil",
    fourthPlace: "Sweden",
    teams: 15,
    matches: 18,
    goals: 84
  },
  {
    year: 1934,
    host: "Italy",
    champion: "Italy",
    runnerUp: "Czechoslovakia",
    thirdPlace: "Germany",
    fourthPlace: "Austria",
    teams: 16,
    matches: 17,
    goals: 70
  },
  {
    year: 1930,
    host: "Uruguay",
    champion: "Uruguay",
    runnerUp: "Argentina",
    thirdPlace: "United States",
    fourthPlace: "Yugoslavia",
    teams: 13,
    matches: 18,
    goals: 70
  }
];

export const worldCupFacts: WorldCupFact[] = [
  {
    id: 1,
    title: "Trophy Weight",
    content: "The FIFA World Cup trophy weighs 6.175 kg, is made of 18K gold, and is valued at approximately $10 million.",
    icon: "🏆"
  },
  {
    id: 2,
    title: "Most Goals",
    content: "German striker Miroslav Klose holds the record for most World Cup goals with 16 goals.",
    icon: "⚽"
  },
  {
    id: 3,
    title: "Attendance Record",
    content: "The 1950 Brazil World Cup final attracted over 170,000 spectators, setting an all-time record.",
    icon: "🌍"
  },
  {
    id: 4,
    title: "Brazil's Record",
    content: "Brazil is the only country to have participated in every World Cup, winning 5 titles.",
    icon: "🇧🇷"
  },
  {
    id: 5,
    title: "Fastest Goal",
    content: "In the 2002 World Cup, Turkish forward Hakan Sukur scored the fastest goal in tournament history after just 11 seconds.",
    icon: "⚡"
  },
  {
    id: 6,
    title: "Youngest Champion",
    content: "Brazilian star Pele was only 17 years old when he won the World Cup in 1958, making him the youngest champion in tournament history.",
    icon: "🏅"
  },
  {
    id: 7,
    title: "Oldest Player",
    content: "Egyptian goalkeeper Essam El-Hadary was 45 years old at the 2018 World Cup, making him the oldest player in World Cup history.",
    icon: "🕰️"
  },
  {
    id: 8,
    title: "Most Appearances",
    content: "Mexico defender Rafael Marquez appeared at five World Cups from 2002 through 2018, a landmark run for the modern era.",
    icon: "🌟"
  }
];
export const worldCup2026Info = {
  hostCountries: ["United States", "Canada", "Mexico"],
  startDate: "June 11, 2026",
  endDate: "July 19, 2026",
  teams: 48,
  groups: 12,
  matches: 80,
  stadiums: 16,
  cities: 16,
  format: "48 teams divided into 12 groups of 4 teams each, with the top two and 8 best third-place teams advancing to the Round of 32",
  keyInfo: [
    "First World Cup to be co-hosted by three countries",
    "First World Cup to feature 48 teams",
    "Matches will be played in 16 stadiums across 16 cities",
    "The United States will host 60 matches, while Mexico and Canada will each host 10",
    "The final will be held in the United States"
  ]
};

