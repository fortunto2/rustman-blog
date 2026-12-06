// PLANTED for the error-tracking check (6 Dec 2026). Removed in the next commit.
export const onRequest = (ctx: { request: Request }) => {
  if (new URL(ctx.request.url).searchParams.has('server')) {
    throw new Error('planted server error: error-tracking check 2026-12-06');
  }
  return new Response(
    `<!doctype html><meta charset="utf-8"><title>planted</title>
<script defer src="https://analytics.superduperai.co/sda.js" data-source="rustman"></script>
<p>planted errors for the error-tracking check</p>
<script>setTimeout(function(){
  var i=new Image();i.src='/sda-boom-missing.png';document.body.appendChild(i);
  Promise.reject(new Error('planted rejection: error-tracking check 2026-12-06'));
  throw new Error('planted browser error: error-tracking check 2026-12-06');
},2000)</script>`,
    { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } },
  );
};
