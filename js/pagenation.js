// const Pagination = () => {
//     const container = document.querySelector('.pagination');
//     const items = container.querySelectorAll('.pagination__items li');
//     const prevLink = container.querySelector('.pagination__prev');
//     const nextLink = container.querySelector('.pagination__next');
//     const changeActive = event => {
//         event.preventDefault();
//         for (const item of items) {
//             item.classList.remove('is-active');
//         }
//         event.target.parentElement.classList.add('is-active');
//     };
//     const moveActive = direction => {
//         let i = 0;
//         let len = items.length;
//         for (; i < len; i++) {
//             if (items[i].classList.contains('is-active')) {
//                 break;
//             }
//         }
//         const nextIndex = Math.min(len - 1, Math.max(0, i + direction));
//         if (nextIndex !== i) {
//             items[i].classList.remove('is-active');
//             items[nextIndex].classList.add('is-active');
//         }
//     };
//     const moveLeft = event => {
//         event.preventDefault();
//         moveActive(-1);
//     };
//     const moveRight = event => {
//         event.preventDefault();
//         moveActive(1);
//     };
//     for (const item of items) {
//         const link = item.querySelector('a');
//         link.addEventListener('click', changeActive);
//     }
//     prevLink.addEventListener('click', moveLeft);
//     nextLink.addEventListener('click', moveRight);
// };
// Pagination();