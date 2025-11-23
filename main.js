// 제품 카드 클릭 이벤트
document.addEventListener('DOMContentLoaded', () => {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        card.addEventListener('click', function() {
            const brand = this.querySelector('.product-brand').textContent;
            console.log('제품 클릭:', brand);
            // 여기에 제품 상세 페이지로 이동하는 로직을 추가할 수 있습니다
        });
    });
    
    // 제품 카드 호버 효과
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
        });
    });
});
