const baseUrl = '/api/v1/boards';

export function getBoards(page, size) {
    const url = `${baseUrl}/all?page=${page}&size=${size}`;

    return fetch(url, { method: 'GET' })
        .then(response => {
            if (!response.ok) {
                console.log('게시글 목록을 불러오는데 실패했습니다.')
            }

            return response.json();
        })
}

export function createBoard(requestBodyData) {
    return fetch(baseUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBodyData)
    })
        .then(response => {

            if (!response.ok) {
                return response.json().then(errorBody => {
                    alert(`게시글 생성 실패: ${errorBody.error}`);
                });
            }
        })
}