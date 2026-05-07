export const checklistData = {
  hr: [
    {
      id: 'hr-0',
      icon: '📋',
      title: '입사 서류 및 행정 처리',
      tasks: [
        { id: 'hr-0-0', label: '입사지원서·이력서 원본 수령 및 보관', note: 'HR 파일서버 /인사기록/ 폴더에 업로드', tag: 'day1' },
        { id: 'hr-0-1', label: '근로계약서 작성 및 서명 완료', note: '전자서명 시스템(DocuSign) 또는 자필 서명 2부', tag: 'day1' },
        { id: 'hr-0-2', label: '주민등록증 사본 및 통장 사본 수령', note: '', tag: 'day1' },
        { id: 'hr-0-3', label: '4대보험 취득 신고 (건강·국민·고용·산재)', note: '입사일로부터 14일 이내 처리', tag: 'week1' },
        { id: 'hr-0-4', label: '인사 시스템(ERP) 사원 등록', note: '부서·직급·연봉 정보 입력', tag: 'day1' },
      ],
    },
    {
      id: 'hr-1',
      icon: '💻',
      title: '시스템 계정 및 장비 세팅',
      tasks: [
        { id: 'hr-1-0', label: '사내 이메일 계정 생성 및 안내', note: 'Google Workspace / Microsoft 365 관리자에게 요청', tag: 'day1' },
        { id: 'hr-1-1', label: '사원증(출입증) 발급', note: '', tag: 'day1' },
        { id: 'hr-1-2', label: '업무용 노트북 / 모니터 지급 및 수령 확인서 작성', note: '', tag: 'day1' },
        { id: 'hr-1-3', label: '그룹웨어(슬랙·Teams 등) 채널 초대', note: '#공지, #HR팀, #전사-자유 채널 필수 추가', tag: 'day1' },
      ],
    },
    {
      id: 'hr-2',
      icon: '📚',
      title: '교육 및 오리엔테이션',
      tasks: [
        { id: 'hr-2-0', label: '회사 비전·미션·조직도 오리엔테이션 진행', note: '', tag: 'day1' },
        { id: 'hr-2-1', label: '취업규칙·복리후생 안내 (연차·경조사 등)', note: '', tag: 'week1' },
        { id: 'hr-2-2', label: '개인정보 보호 교육 이수', note: '온라인 LMS 또는 집합교육 (1시간 이상)', tag: 'week1' },
        { id: 'hr-2-3', label: '성희롱 예방 교육 이수 확인', note: '', tag: 'month1' },
        { id: 'hr-2-4', label: 'HR 직무 전용 온보딩 교육 (채용·노무·급여) 완료', note: '', tag: 'month1' },
      ],
    },
    {
      id: 'hr-3',
      icon: '🤝',
      title: '관계 형성 및 적응 지원',
      tasks: [
        { id: 'hr-3-0', label: '버디(Buddy) 배정 및 첫 만남 주선', note: '', tag: 'day1' },
        { id: 'hr-3-1', label: '팀장 1:1 미팅 스케줄 확인 (1주차 내)', note: '', tag: 'week1' },
        { id: 'hr-3-2', label: '30일 체크인 미팅 일정 등록', note: '적응도·애로사항 확인용 캘린더 초대', tag: 'month1' },
      ],
    },
  ],
  dev: [
    {
      id: 'dev-0',
      icon: '🔐',
      title: '계정 및 접근 권한 설정',
      tasks: [
        { id: 'dev-0-0', label: 'GitHub / GitLab 조직 초대 수락', note: '', tag: 'day1' },
        { id: 'dev-0-1', label: 'Jira / Linear 프로젝트 접근 권한 부여', note: '', tag: 'day1' },
        { id: 'dev-0-2', label: 'AWS / GCP / Azure 계정 또는 IAM 역할 할당', note: '최소 권한 원칙으로 부여 후 90일 리뷰 예약', tag: 'day1' },
        { id: 'dev-0-3', label: 'VPN 클라이언트 설치 및 연결 확인', note: '', tag: 'day1' },
        { id: 'dev-0-4', label: 'SSO / MFA 등록 완료', note: '', tag: 'day1' },
      ],
    },
    {
      id: 'dev-1',
      icon: '⚙️',
      title: '개발 환경 세팅',
      tasks: [
        { id: 'dev-1-0', label: '로컬 개발 환경 README 따라 세팅 완료', note: '막히는 부분은 README 이슈로 등록 (문서 개선 기여!)', tag: 'week1' },
        { id: 'dev-1-1', label: '패키지 매니저 및 런타임 버전 통일 (nvm / pyenv 등)', note: '', tag: 'week1' },
        { id: 'dev-1-2', label: 'IDE 설치 및 팀 공유 설정 파일(.editorconfig, eslint) 적용', note: '', tag: 'week1' },
        { id: 'dev-1-3', label: '로컬에서 앱 빌드 & 테스트 실행 성공', note: '', tag: 'week1' },
        { id: 'dev-1-4', label: '스테이징 환경 접속 및 기본 동작 확인', note: '', tag: 'week1' },
      ],
    },
    {
      id: 'dev-2',
      icon: '🗺️',
      title: '코드베이스 파악',
      tasks: [
        { id: 'dev-2-0', label: '전체 아키텍처 문서 읽기 (Notion / Confluence)', note: '', tag: 'week1' },
        { id: 'dev-2-1', label: '주요 레포지토리 클론 및 디렉토리 구조 파악', note: '', tag: 'week1' },
        { id: 'dev-2-2', label: '코드 리뷰 가이드 & Git 브랜치 전략 숙지', note: '', tag: 'week1' },
        { id: 'dev-2-3', label: '첫 번째 Good First Issue 선택 및 PR 제출', note: '작은 버그 수정·문서 개선도 OK', tag: 'month1' },
      ],
    },
    {
      id: 'dev-3',
      icon: '🚀',
      title: '팀 프로세스 적응',
      tasks: [
        { id: 'dev-3-0', label: '스프린트 플래닝 / 데일리 스탠드업 참여', note: '', tag: 'week1' },
        { id: 'dev-3-1', label: '온콜(On-call) 로테이션 일정 & 런북 숙지', note: '', tag: 'month1' },
        { id: 'dev-3-2', label: '팀 테크 스택 및 의존성 주요 결정 사항 파악', note: 'ADR(Architecture Decision Records) 읽기', tag: 'month1' },
        { id: 'dev-3-3', label: '멘토(시니어 개발자)와 주간 1:1 일정 등록', note: '', tag: 'week1' },
        { id: 'dev-3-4', label: '30일 성과 목표 초안 작성 후 팀장 리뷰', note: '', tag: 'month1' },
      ],
    },
  ],
}

export const TAG_LABELS = {
  day1: 'Day 1',
  week1: '1주차',
  month1: '1개월',
}
