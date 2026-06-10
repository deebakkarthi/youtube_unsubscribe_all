(async () => {
  const PAUSE  = 140;
  const LABELS = {
    prompt  : ['Unsubscribe from'],
    confirm : ['Unsubscribe']
  };
  const rows = [...document.querySelectorAll('ytd-channel-renderer')];
  console.log(`Found ${rows.length} channels`);
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  let processed = 0;
  for (const row of rows) {
    const btn = row.querySelector(
      `[aria-label^="${LABELS.prompt[0]}"],[aria-label^="${LABELS.prompt[1]}"]`
    );
    if (!btn) continue;
    btn.click();

    await sleep(300);
    const confirm = document.querySelector(
      `yt-confirm-dialog-renderer #confirm-button tp-yt-paper-button,
       yt-confirm-dialog-renderer [aria-label^="${LABELS.confirm[0]}"],
       yt-confirm-dialog-renderer [aria-label^="${LABELS.confirm[1]}"]`
    );
    confirm?.click();

    processed++;
    console.log(`${processed}/${rows.length}`);
    await sleep(PAUSE);
  }
  console.log('Finished');
})();

