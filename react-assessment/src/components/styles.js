export const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body { font-family: 'DM Sans', sans-serif; background: #EDEAE3; color: #1a1a1a; min-height: 100vh; }

  /* Navbar */
  .navbar {
    background: #EDEAE3;
    border-bottom: 2px solid #1a1a1a;
    padding: 0 40px;
    height: 56px;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 32px;
    position: sticky;
    top: 0;
    z-index: 100;
  }
  .nav-link {
    font-family: 'DM Sans', sans-serif;
    font-weight: 600;
    font-size: 15px;
    letter-spacing: 0.03em;
    color: #1a1a1a;
    cursor: pointer;
    padding: 4px 0;
    border-bottom: 2px solid transparent;
    transition: border-color 0.2s;
    text-decoration: none;
  }
  .nav-link:hover, .nav-link.active { border-bottom-color: #1a1a1a; }

  /* Page wrapper */
  .page {
    max-width: 880px;
    margin: 0 auto;
    padding: 64px 32px;
  }
  .page-title {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(44px, 8vw, 76px);
    line-height: 1.0;
    letter-spacing: 0.02em;
    text-align: center;
    color: #1a1a1a;
    margin-bottom: 48px;
  }

  /* Section toggle buttons */
  .section-buttons {
    display: flex;
    gap: 24px;
    justify-content: center;
    flex-wrap: wrap;
    margin-bottom: 52px;
  }
  .section-btn {
    background: #fff;
    border: 2px solid #1a1a1a;
    color: #1a1a1a;
    font-family: 'DM Sans', sans-serif;
    font-weight: 600;
    font-size: 13px;
    letter-spacing: 0.05em;
    padding: 13px 26px;
    cursor: pointer;
    text-transform: uppercase;
    transition: background 0.18s, color 0.18s, transform 0.12s;
  }
  .section-btn:hover, .section-btn.active-btn {
    background: #1a1a1a;
    color: #EDEAE3;
    transform: translateY(-2px);
  }

  /* Table */
  .table-label {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #999;
    margin-bottom: 8px;
  }
  .data-table {
    width: 100%;
    border-collapse: collapse;
    border: 1.5px solid #c8c3bb;
    background: #fff;
  }
  .data-table th {
    background: #f5f2ec;
    font-family: 'DM Sans', sans-serif;
    font-weight: 600;
    font-size: 12px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    padding: 12px 16px;
    border: 1px solid #c8c3bb;
    text-align: left;
    color: #555;
  }
  .data-table td {
    padding: 12px 16px;
    border: 1px solid #ddd8d0;
    font-size: 14px;
    color: #1a1a1a;
  }
  .data-table tr:nth-child(even) td { background: #faf9f6; }
  .empty-row td {
    color: #bbb;
    font-style: italic;
    font-size: 13px;
    text-align: center;
  }

  /* Delete button */
  .delete-btn {
    background: none;
    border: none;
    color: #e03535;
    font-family: 'DM Sans', sans-serif;
    font-weight: 600;
    font-size: 13px;
    cursor: pointer;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    transition: opacity 0.15s;
  }
  .delete-btn:hover { opacity: 0.6; text-decoration: underline; }

  /* Admin form */
  .form-section { margin-bottom: 40px; }
  .form-title {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 28px;
    letter-spacing: 0.04em;
    margin-bottom: 16px;
  }
  .form-row {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
    align-items: center;
  }
  .form-input {
    flex: 1;
    min-width: 140px;
    padding: 12px 16px;
    border: 1.5px solid #c8c3bb;
    background: #fff;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    color: #1a1a1a;
    outline: none;
    transition: border-color 0.2s;
  }
  .form-input:focus { border-color: #1a1a1a; }
  .form-input::placeholder { color: #aaa; }
  .save-btn {
    background: #4646e8;
    border: none;
    color: #fff;
    font-family: 'DM Sans', sans-serif;
    font-weight: 600;
    font-size: 13px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    padding: 12px 26px;
    cursor: pointer;
    transition: background 0.18s, transform 0.12s;
  }
  .save-btn:hover { background: #2e2ec0; transform: translateY(-1px); }

  /* Owner page */
  .owner-page {
    max-width: 600px;
    margin: 0 auto;
    padding: 64px 32px;
    text-align: center;
  }
  .owner-title {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(32px, 5vw, 52px);
    letter-spacing: 0.04em;
    margin-bottom: 40px;
    line-height: 1.1;
  }
  .owner-picture {
    width: 220px;
    height: 180px;
    border: 1.5px solid #1a1a1a;
    background: #f5f2ec;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 32px;
    position: relative;
    overflow: hidden;
  }
  .owner-picture::before, .owner-picture::after {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    border: none;
  }
  .picture-x {
    position: absolute;
    top: 0; left: 0; width: 100%; height: 100%;
    pointer-events: none;
  }
  .picture-label {
    font-size: 13px;
    font-weight: 500;
    color: #888;
    letter-spacing: 0.04em;
    position: relative;
    z-index: 1;
  }
  .bio-title {
    font-family: 'DM Sans', sans-serif;
    font-weight: 700;
    font-size: 14px;
    margin-bottom: 12px;
    text-align: left;
  }
  .bio-text {
    font-size: 13.5px;
    line-height: 1.7;
    color: #333;
    text-align: left;
  }


  /* Loading / Error states */
  .status-text {
    font-size: 14px;
    color: var(--color-text-secondary, #888);
    padding: 20px 0;
    font-family: 'DM Sans', sans-serif;
  }
  .status-text.error { color: #e03535; }
`;
