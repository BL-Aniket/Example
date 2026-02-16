import React from "react";

const LeftImgRightContent = (props) => {
    const content = props.PageContent
    console.log("content leftimgrightcontent", content)

    return (
        <section>
            <div className="grid grid-cols-2 justify-center items-center px-10">
                <div className="">
                    {/* Image */}
                    <img src={content.image} className="" alt={content.title} />
                </div>
                <div className="pe-20 space-y-2">
                    {/* Title */}
                    <div className="text-5xl font-extrabold text-amber-950">{content.title}</div>

                    {/* SubTitle */}
                    <div className="text-3xl font-bold text-amber-950">{content.subTitle}</div>

                    {/* Paragraph */}
                    <div className="text-amber-950">{content.para}</div>

                    {/* Specifications */}
                    <div className="flex gap-2">
                        {content?.specifications?.map((item, idx) => {
                            const icon = item.icon;
                            console.log("icon", icon)
                            return (
                                <div key={idx} className="flex gap-1">
                                    <div className="" dangerouslySetInnerHTML={{ __html: item.icon }} />
                                    <div className="">{item.value}</div>
                                </div>
                            )
                        })}
                    </div>

                    <div className="flex gap-5 items-center">
                        <div className="text-5xl tracking-wide mt-5 text-blue-950" style={{ fontFamily: "Montserrat-ExtraBold, sans-serif" }}>{content.price}</div>
                        <div className="w-auto text-black transition-all duration-500 text-sm mt-6 px-8 py-5 bg-amber-400 rounded-md hover:bg-amber-500 cursor-pointer font-semibold" dangerouslySetInnerHTML={{ __html: content.button }} />
                    </div>
                </div>
            </div>


        </section >
    )
}

export default LeftImgRightContent