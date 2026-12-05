// "Email me" under each post: opens a new email to Ren with the post's title as the subject.
// The address is put together here so it isn't in the page whole (see COMMENT_EMAIL in bin/build-blog.py).
document.addEventListener('click', e => {
  const a = e.target.closest('a.email-me');
  if (!a) return;
  e.preventDefault();
  location.href = 'mailto:' + a.dataset.u + '@' + a.dataset.d +
    '?subject=' + encodeURIComponent('Blog comment: ' + a.dataset.s);
});
