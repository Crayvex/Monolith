const LookBook = () => {
  return (
    <section id="Collection">
      <div className="flex justify-between px-4 pt-8 items-end">
        <div>
          <p className="space-x-4 text-sm text-gray-400">SEASONAL EDIT</p>
          <h1 className="text-6xl font-bold">
            CURATED <br /> COLLECTIONS
          </h1>
        </div>
        <p className="text-right text-gray-400 text-sm max-w-xl">
          Limited edition capsules designed for the urban <br /> explorer.
          Technical fabrics meet brutalist <br /> silhouettes.
        </p>
      </div>
      <div className="w-full px-6 my-10 mb-600 h-full grid grid-cols-2 grid-rows-10 gap-4">
        <div className="box row-span-10  bg-[url(https://lh3.googleusercontent.com/aida-public/AB6AXuASZroJIb33NLoH-NIMChKuQducPLihOZ6eMYQ5pCDpgOoYMfCKuu0rkFlYnmTFqg3sSmscM8H9gmW2-YpQyo04pW8fyFtXiO5B19x1gzUdFn8HaL0dyBXddddCwynw0-XZUMg9a1BUvHF5yDqerX3As0XbL5ZrQld5xrex6q65z2WFQGaR9cK3coVpkIHrKK33VZhNO6aQsJtUjvOIoukK5d91RuPnUByT7UA5YVHf1f5D2TBQ2LrWOTo93cyJPK_kBvLP4eUIKQ)] bg-no-repeat bg-cover h-full"></div>

        <div className="box row-span-5 relative bg-[url(https://lh3.googleusercontent.com/aida-public/AB6AXuBEgFAAm62yLXMhcPUFsfwp53tOHJKqmaS9D2gnx1IN2yVZfalftDDfVK1kI6b4wPfcjcDPRVfs4e4u1CSb5l_WLP_yMoKne9M-D2O_od68HPsN9_MrHJHCH31ew5iJ2JZyXQnKKNK8k9QME1raGN6FfK-whmxt6DzbexJqh6JzMiUofte571BNqzohvEwPfwH8sOoG7VXEiELFCX9hhg3czoQTKkLFMPVCzWwfrUM-7obF7SV69vWkhbjj90-wwCV6T8pXJsUhyg)] bg-no-repeat bg-cover bg-top">
          <p className="absolute bottom-1">MONOLITH ESSENTIALS</p>
        </div>
        <div className="box relative row-span-5 col-start-2 row-start-6 bg-[url(https://lh3.googleusercontent.com/aida-public/AB6AXuDzXxPfms8jC67Umo3vx53OIR37PCaBMOV81KEfUJYQCyGUEvLbCVv2b8WBzT9FKVYntay1OCZuxk6iGIZfLCweSYWLTp8zZAWyi4NKraMHrNMTV1gDZDZ-6qpQmPqHIvE3ib4Yi1Tvr1Q7REHQvv0E436uFVC8wWf1TBONxHw8960ZNh02XwoSRSFb1rNj0DkDmd1WcmKQbq8LBc-r9lmW16ev9FrEq_DhrQnuDGD447BPTf1WUDIijRLnJYVlCRqhDafGCU8gkA)] bg-no-repeat bg-cover bg-center">
          <p className="absolute bottom-1">ARCHIVE HARDWARE</p>
        </div>
      </div>
    </section>
  );
};

export default LookBook;
