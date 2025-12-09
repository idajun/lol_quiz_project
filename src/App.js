import React, { useState } from "react";
import "./styles.css";

export default function App() {
  const questions = [
    "새로운 일을 할 때 당신의 스타일은?",
    "스트레스 받을 때 행동은?",
    "경쟁 상황에서 당신은?",
    "리더 역할을 맡는 것에 대한 느낌은?",
    "위기 상황에서의 당신의 대처 방식은?",
    "사람들과의 관계에서 당신은?",
    "계획을 세우는 습관은?",
    "팀 활동에서 당신의 역할은?",
    "위험 감수 성향은?",
    "감정 표현은?",
    "문제 해결 방식은?",
    "몰입할 때 당신은?",
    "갈등 상황에서는?",
    "성취감 느끼는 순간은?",
    "새로운 사람을 만날 때 당신은?",
    "성격을 한 단어로 표현하면?",
    "감정 기복은 어떤 편?",
    "규칙과 자유 중 어떤 것을 선호?",
    "갈망하는 플레이 감성은?",
    "당신이 챔피언에게 바라는 것은?"
  ];

  const options = [
    ["바로 시작해보며 배우는 편", "계획을 세운 뒤 시작", "유동적으로 조절"],
    ["즉각 행동", "혼자 시간", "대화로 해소"],
    ["승부욕 강함", "기회 노림", "협력 우선"],
    ["리더 선호", "시키면 함", "후방 지원 선호"],
    ["즉각 돌파", "분석 후 행동", "주변 안정"],
    ["주도적", "차분함", "상대에 따라 다름"],
    ["꼼꼼한 계획", "필요한 만큼만", "즉흥적"],
    ["조정/리드", "묵묵히 처리", "분위기 메이커"],
    ["도전적", "안정적", "유동적"],
    ["솔직", "속으로 억눔", "상대에 따라 다름"],
    ["실험형", "분석형", "조언형"],
    ["짧고 강하게", "오래 천천히", "자주 몰입"],
    ["직접 해결", "반응 보고 접근", "갈등 회피"],
    ["큰 목표 달성", "꾸준함 완성", "도움 줄 때"],
    ["금방 친해짐", "천천히 적응", "소수 인맥"],
    ["열정적", "논리적", "온화함", "유연함", "차분함", "즉흥적"],
    ["기복 있음", "보통", "적음"],
    ["규칙적 환경", "자유로운 환경", "상황 따라 다름"],
    ["한방 스타일", "지속 압박", "지켜주는 스타일", "심리전", "화려한 스킬 난사"],
    ["캐리력", "생존력", "단단함", "유틸성", "심리전", "손맛"]
  ];

  const [answers, setAnswers] = useState(Array(20).fill(null));
  const [result, setResult] = useState(null);

  const handleSelect = (qIndex, option) => {
    const updated = [...answers];
    updated[qIndex] = option;
    setAnswers(updated);
  };

  const calculateResult = () => {
    const score = answers.join(" ");
    let champs = [];

    if (score.includes("논리적") || score.includes("분석"))
      champs.push("오리아나", "빅토르", "라이즈");
    if (score.includes("도전적") || score.includes("한방"))
      champs.push("제드", "야스오", "이렐리아");
    if (score.includes("지켜주는") || score.includes("온화함"))
      champs.push("룰루", "소라카", "나미");
    if (score.includes("유틸성") || score.includes("분위기"))
      champs.push("잔나", "레오나", "노틸러스");
    if (score.includes("꾸준함")) champs.push("카서스", "카시오페아");
    if (score.includes("즉흥적") || score.includes("감정"))
      champs.push("카타리나", "에코");
    if (score.includes("도전적") && score.includes("도전"))
      champs.push("리븐", "피오라");

    if (champs.length === 0) champs = ["아리", "럭스"];

    setResult(champs);
  };

  return (
    <div className="container">
      <h1 className="title">LoL 성격 기반 챔피언 추천</h1>

      {!result && (
        <>
          {questions.map((q, i) => (
            <div key={i} className="card">
              <p className="question">{i + 1}. {q}</p>
              {options[i].map((opt, idx) => (
                <button
                  key={idx}
                  className={answers[i] === opt ? "option selected" : "option"}
                  onClick={() => handleSelect(i, opt)}
                >
                  {opt}
                </button>
              ))}
            </div>
          ))}
          <button className="submit" onClick={calculateResult}>
            결과 보기
          </button>
        </>
      )}

      {result && (
        <div className="result">
          <h2>당신에게 어울리는 챔피언</h2>
          {result.map((c, idx) => (
            <p key={idx} className="champ">{c}</p>
          ))}
          <button className="reset" onClick={() => setResult(null)}>
            다시 하기
          </button>
        </div>
      )}
    </div>
  );
}