const baseUrl = '/api/v1/boards';

/**
 * 게시글 전체 조회 API입니다. 
 * 
 * @param page(조회할 페이지 번호)
 * @param size (페이지당 조회되는 요소의 개수)
 * @return 조회된 게시글 리스트 [id, title, content, createdAt, modifiedAt]
 */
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

/**
 * 게시글 생성 API입니다. 
 * @body title (제목), content (내용)
 * @return 생성된 게시글 [id, title, content, createdAt, modifiedAt]
 */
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