function Home() {
    return (
        <section className={"grid grid-flow-col grid-rows-12 grid-cols-4 gap-6 h-[95vh] border p-4"}>
            <div className={"border border-blue-500 row-span-6"}></div>
            <div className={"border border-blue-500 row-span-4"}></div>
            <div className={"border border-blue-500 row-span-2"}></div>
            <div className="flex flex-wrap justify-center border border-blue-500 size-full
                pt-4 col-span-2 row-span-6
                h-full aspect-[3/2] bg-slate-800 text-white rounded-[20px]
                [--r:20px] [--s:200px] [--a:15deg] [--p:50%]
                [--_m:calc(100%-var(--r)),#000_calc(100%_-_1px),#0000]
                [--_d:calc((var(--s)_+_var(--r))*cos(var(--a)))]
                [mask:radial-gradient(var(--r)_at_calc(var(--p)_+_var(--_d))_var(--_m)),radial-gradient(var(--r)_at_calc(var(--p)_-_var(--_d))_var(--_m)),radial-gradient(var(--s)_at_var(--p)_calc(100%+sin(var(--a))*var(--s)),#0000_100%,#000_calc(100%_+_1px))_0_calc(var(--r)*(sin(var(--a))-1))_no-repeat,linear-gradient(90deg,#000_calc(var(--p)_-_var(--_d)),#0000_0_calc(var(--p)_+_var(--_d)),#000_0)]
                ">
                <h4 className="text-lg text-center basis-5/5 border h-fit">Department of{" "}
                    <span className="font-bold">Computer Science & Engineering</span>
                    {" "}proudly presents</h4>
                <h2 className="h-fit text-[5rem] border">OZMENTA <span>'26</span></h2>
            </div>
            <div className="inner-radius-left border border-blue-500 col-span-1 row-span-6
                bg-slate-800">
            </div>
            <div className={"inner-radius-right border border-blue-500 col-span-1 row-span-6 " +
                "bg-slate-800"}></div>
            <div className={"border border-blue-500 row-span-2"}></div>
            <div className={"border border-blue-500 row-span-8"}></div>
            <div className={"border border-blue-500 row-span-2"}></div>
        </section>
    )
}

export default Home;