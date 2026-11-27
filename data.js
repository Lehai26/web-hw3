// data.js : 내 영화 10편 데이터 / 레탄하이(2551017) 
// 영화 한 편 = 객체 하나. 키 8개 : title, year, date, rating, poster









const movies = [
 { 
    type:"mine",
    rank:null,
    title:"미션 파서블", 
    year:2021, 
    date:"2021-02-17",
    rating:7.40,
    poster: "/xul24PvmhG1smXsAcOPCeeuKLUN.jpg" ,
    audience:0,
    overview:" 입금만 되면 뭐든 가능해지는 흥신소 사장 우수한 앞에 어느 날 열정 충만 비밀 요원 유다희가 현금 천 만원과 함께 찾아 온다. 무기 밀매 사건을 해결하자며, 대놓고 공조를 요청해 온 것. 혼자일 때보다 둘일 때 더 눈에 띄는 두 사람. 작전을 거듭해 갈수록 사건은 커져만 가고, 형사들이 오해할만한 단서를 여기저기 흘리고 다녀 수배 목록에 오르기도 하지만 아찔한 이 공조를 멈출 수는 없다 "
},
 
 { 
    type: "mine",
    rank: null,
    title:"미션 임파서블",
     year: 1996, 
     date: "1996-05-22",
    rating: 7.03, 
    poster: "/6vDaYhZypJzd8r0NnSY2JPIX6Y5.jpg" ,
    audience:0,
    overview:"동유럽 첩보원들의 비밀 명단을 훔쳐 무기상에 팔아 넘기려는 음모를 막기 위해 짐 펠프스가 이끄는 CIA 최고의 팀 미션 임파서블이 투입된다. 그러나 대사관 파티에 잠입하여 동료들과 함께 작전을 수행하던 중 팀의 리더였던 이단 헌트만이 구사일생으로 혼자 살아 남는다. 곧 이어 본부에 연락을 취한 헌트는 이번 작전이 CIA 내에 침투한 이중간첩의 체포작전이라는 것과 자신이 범인으로 지목된 것을 알고 재빨리 피신한다. 그는 자신을 함정에 빠뜨리고 동료들을 살해한 진짜 범인을 찾기 위해 나선다. 마침내 그는 컴퓨터의 접속암호를 풀어 무기 밀매상인 맥스와 연락을 취하는데... "
},

    

 {type: "mine",
    rank: null,
    
    title:"미션",
     year: 1986, 
     date: "1986-09-06",
 rating: 7.40, 
 poster: "/lZeIe0FsT4jKsVvJxg90ygHsmf2.jpg" ,
    audience:0,
    overview:"우리는, 죽음의 경계 앞에 서 있다. 18세기, 극단의 시대. 원주민 과라니족의 마을로 선교활동을 온 ‘가브리엘 신부’와 살인 복역수 ‘멘도자’는 포르투갈 영토에 편입되어 죽음의 위기에 처한 원주민들을 목격한다.무력 VS 비폭력. 이들을 지키기 위해 서로 다른 선택을 감행하는 두 사람, 과연 두 사람은 그들을 지켜낼 수 있을까? "
},
 
 { 
    type: "mine",
    rank: null,
    title:"미션 임파서블: 로그네이션", 
    year: 2015,
     date: "2015-07-28",
 rating: 7.20,
  poster: "/s2426EIW0arpjN0R0qErJfXQxZD.jpg" ,
    audience:0,
    overview:"미국정부로부터 해체 통보를 받게 된 최첨단 첩보기관 IMF.  에단 헌트를 포함한 팀원들은 모두 뿔뿔이 흩어지게 되고, 정체불명의 테러조직 신디케이트는 IMF 전멸 작전을 펼친다. 신디케이트에게 납치된 에단 헌트는 의문의 여인 일사의 도움을 받아 극적 탈출에 성공하고 다시 팀원들을 불러 모은다. 리더 에단 헌트부터 전략 분석요원 브랜트, IT 전문요원 벤지, 해킹 전문요원 루터, 그리고 정체를 알 수 없는 일사까지. 다시 모인 그들은 역대 가장 위협적인 적 신디케이트에 맞서는 불가능한 미션을 펼친다 "
},
 { 

    type:"mine",
    rank: null,
    title:"미션 임파서블: 파이널 레코닝", 
    year: 2025, 
    date: "2025-05-17",
 rating: 7.16,
  poster: "/iNJsojTGQoOWL9f9U23jsibONVu.jpg" ,
    audience:0,
overview:"디지털상의 모든 정보를 통제할 수 있는 사상 초유의 무기로 인해 전 세계 국가와 조직의 기능이 마비되고, 인류 전체가 위협받는 절체절명의 위기가 찾아온다. 이를 막을 수 있는 건 오직 존재 자체가 기밀인 에단 헌트와 그가 소속된 IMF뿐이다. 무기를 무력화하는 데 반드시 필요한 키를 손에 쥔 에단 헌트. 오랜 동료 루터와 벤지, 그리고 새로운 팀원이 된 그레이스, 파리, 드가와 함께 지금껏 경험했던 그 어떤 상대보다도 강력한 적에 맞서 모두의 운명을 건 불가능한 미션에 뛰어든다. "
},

    { 
        
  type:"boxoffice",
    rank: 1,
    title: "미션: 구출작전 ", 
    year: 2025, 
    date: "2025-09-04",
    rating: 6.4,
    poster: "/2ceVO8N44bAllaevPl2CKyFejCv.jpg",
    audience: 2248126,
overview:"줄거리 정보가 없습니다. "},

     { 
        
    type:"boxoffice",
    rank: 2,
    title:"라스트 미션 ", 
    year: 2018, 
    date: "2018-12-14",
    rating: 6.8,
    poster: "/rgXoleAFRubQxoH4d1JeUAHHeM.jpg",
    audience:3374510,
overview:"줄거리 정보가 없습니다. "},

     { 
        
    type:"boxoffice",
    rank: 3,
    title:"미션 ", 
    year: 2024, 
    date: "2024-11-30",
    rating: 7.1,
    poster: "/gHQTg7KgC7VPMcy6f6zfJc8fu34.jpg",
    audience:104874,
overview:"줄거리 정보가 없습니다. "},

{ 
        
    type:"boxoffice",
    rank: 4,
    title:"미션 임파서블: 폴아웃 ", 
    year: 2018, 
    date:"2018-07-25",
    rating:7.4,
    poster:"/u8gdbmvbypmVmoCJyPkBiJyvAvv.jpg",
    audience: 1999477,
overview:"줄거리 정보가 없습니다. "},

    { 
        
    type:"boxoffice",
    rank: 5,
    title: " 트랜스포터: 라스트 미션 ", 
    year: 2008, 
    date: "2008-11-26",
    rating: 6.1,
    poster: "/ai5gzHA5uWT0krEXrMfepdmJ6Qg.jpg",
    audience:77153,
overview:"줄거리 정보가 없습니다. "},


];


