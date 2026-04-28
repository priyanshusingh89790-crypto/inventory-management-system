function Profile() {
  return (
    <section className="grid gap-4 lg:grid-cols-[1.35fr_1fr]">
      <article className="flex items-center gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-lg shadow-slate-900/5">
        <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-brand-600 font-extrabold text-white">
          PV
        </div>
        <div>
          <p className="mb-1 text-xs font-extrabold uppercase text-brand-600">Warehouse Admin</p>
          <h2 className="text-xl font-bold text-slate-950">Priyanshu Verma</h2>
          <span className="text-sm text-slate-500">Frontend-only demo profile</span>
        </div>
      </article>

      <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-lg shadow-slate-900/5">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-bold text-slate-950">Preferences</h2>
          <span className="text-sm text-slate-500">Dummy settings</span>
        </div>
        <div className="mt-4 grid gap-2.5">
          <div className="flex items-center justify-between gap-3 rounded-lg bg-slate-50 p-3">
            <strong className="block text-slate-950">Email alerts</strong>
            <span className="text-right text-sm text-slate-500">Low stock notifications enabled</span>
          </div>
          <div className="flex items-center justify-between gap-3 rounded-lg bg-slate-50 p-3">
            <strong className="block text-slate-950">Default warehouse</strong>
            <span className="text-right text-sm text-slate-500">Main Inventory Room</span>
          </div>
          <div className="flex items-center justify-between gap-3 rounded-lg bg-slate-50 p-3">
            <strong className="block text-slate-950">Role</strong>
            <span className="text-right text-sm text-slate-500">Inventory Manager</span>
          </div>
        </div>
      </article>
    </section>
  );
}

export default Profile;
