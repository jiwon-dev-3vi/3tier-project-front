export function pagination(paginationContainer, boardPageInfo, loadBoards) {
    paginationContainer.innerHTML = '';

    const totalPages = boardPageInfo.totalPages;
    const currentPage = boardPageInfo.number; 

    if (totalPages < 2) {
        return;
    }

    //prev 버튼 추가
    const prevButton = createMoveButton("Prev", currentPage === 0, currentPage - 1, loadBoards);
    paginationContainer.appendChild(prevButton);

    // 페이지 번호 버튼들 생성
    for (let i = 1; i <= totalPages; i++) {
        const pageButton = document.createElement("button");
        pageButton.className = "page-btn"

        pageButton.textContent = i;
        pageButton.addEventListener('click', () => loadBoards(i - 1));

        paginationContainer.appendChild(pageButton);
    }

    //next 버튼추가
    const nextButton = createMoveButton("Next", currentPage + 1 === totalPages, currentPage + 1, loadBoards);
    paginationContainer.appendChild(nextButton);
}

function createMoveButton(name, isDisabled, pageNumber, loadBoards) {
    const button = document.createElement('button');
    button.className = "page-btn"
    button.textContent = name;
    button.disabled = isDisabled;
    button.addEventListener('click', () => loadBoards(pageNumber));

    return button;
}