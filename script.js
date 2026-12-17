// Teachable Machine에서 내보낸 공유 URL로 교체하세요.
const MODEL_URL = "https://teachablemachine.withgoogle.com/models/7dOuAwJRy/";
const THRESHOLD = 0.75;
const $ = id => document.getElementById(id);
const guides = {
    plastic: [
        '플라스틱',
        '내용물을 비우고 세척하세요.',
        '라벨 등 다른 재질을 가능한 한 분리하세요.',
        '재활용 표시와 지역별 기준을 확인하세요.'
    ],
    paper: [
        '종이',
        '테이프와 비닐 등 다른 재질을 제거하세요.',
        '물에 젖지 않도록 모아 배출하세요.',
        '오염된 종이는 별도 배출 기준을 확인하세요.'
    ],
    metal: [
        '캔·고철',
        '내용물을 비우고 세척하세요.',
        '다른 재질의 뚜껑을 분리하세요.',
        '가스용기 등은 별도 배출 지침을 확인하세요.'
    ],
    glass: [
        '유리',
        '유리병의 내용물을 비우고 헹구세요.',
        '다른 재질의 뚜껑을 분리하세요.',
        '깨진 유리와 도자기는 유리병과 배출 방법이 다릅니다.'
    ],
    cardboard: [
        '골판지',
        '테이프와 운송장을 제거하세요.',
        '상자를 펼쳐 부피를 줄이세요.',
        '오염된 상자는 별도 기준을 확인하세요.'
    ],
    trash: [
        '일반쓰레기',
        '재활용 가능한 물질이 섞여 있는지 확인하세요.',
        '음식물과 위험 폐기물은 별도로 분리하세요.',
        '지역별 종량제 배출 기준을 확인하세요.'
    ]
};

let model, loading, generation = 0, objectURL;

// AI 모델 불러오기
async function loadModel() {
    if (model) return model;

    if (!loading) {
        loading = (async () => {
            if (MODEL_URL.includes('모델ID')) {
                throw new Error('script.js의 MODEL_URL을 교체하세요.');
            }
            const base = MODEL_URL.replace(/\/+$/, '') + '/';
            return tmImage.load(base + 'model.json', base + 'metadata.json');
        })();
    }

    try {
        model = await loading;
        return model;
    } finally {
        loading = null;
    }
}

// 화면 초기화
function clear() {
    generation++;
    if (objectURL) URL.revokeObjectURL(objectURL);
    objectURL = null;
    $('preview').removeAttribute('src');
    $('preview').hidden = true;
    $('placeholder').hidden = false;
    $('result').hidden = true;
    $('reset').hidden = true;
    $('upload').value = '';
    $('status').textContent = model
        ? 'AI 모델 준비 완료'
        : '이미지를 선택하면 모델을 불러옵니다.';
}

$('reset').addEventListener('click', clear);

// 이미지 업로드 및 분석
$('upload').addEventListener('change', async e => {
    const file = e.target.files[0];
    if (!file) return;

    clear();
    const token = generation;
    $('reset').hidden = false;

    try {
        if (!file.type.startsWith('image/')) {
            throw new Error('이미지 파일을 선택하세요.');
        }

        objectURL = URL.createObjectURL(file);
        const image = new Image();
        image.src = objectURL;
        await image.decode();
        if (token !== generation) return;

        $('preview').src = image.src;
        $('preview').hidden = false;
        $('placeholder').hidden = true;
        $('status').textContent = 'AI 분석 중…';

        const m = await loadModel();
        if (token !== generation) return;
        const predictions = await m.predict(image);
        if (token !== generation) return;

        // 가장 높은 예측 확률의 클래스 선택
        const best = predictions.reduce((a, b) =>
            a.probability > b.probability ? a : b
        );
        const guide = guides[best.className.trim().toLowerCase()];
        const percent = best.probability * 100;

        $('confidence').textContent = percent.toFixed(1) + '%';
        $('probability').value = percent;
        $('guide').replaceChildren();

        // 분류 결과에 맞는 분리배출 방법 안내
        if (!guide || best.probability < THRESHOLD) {
            $('name').textContent = '판별 어려움';
            $('note').textContent = guide
                ? '밝은 곳에서 쓰레기 한 개만 다시 촬영하세요.'
                : '모델 클래스 이름을 확인하세요: ' + best.className;
        } else {
            $('name').textContent = guide[0];
            guide.slice(1).forEach(step => {
                const li = document.createElement('li');
                li.textContent = step;
                $('guide').append(li);
            });
            $('note').textContent = '실제 배출 전 재질과 지역별 기준을 확인하세요.';
        }

        $('result').hidden = false;
        $('status').textContent = '분석 완료';
    } catch (err) {
        if (token === generation) {
            $('status').textContent = '오류: ' + err.message;
        }
    }
});

// 페이지 시작 시 모델 준비
loadModel()
    .then(() => {
        if (generation === 0) $('status').textContent = 'AI 모델 준비 완료';
    })
    .catch(err => {
        if (generation === 0) $('status').textContent = err.message;
    });
