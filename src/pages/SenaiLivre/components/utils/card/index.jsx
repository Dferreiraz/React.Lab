export const Card = ({ image, descimage, title, price }) => {
  return (
    <div className="px-5 py-[30px] flex gap-[15px] flex-col bg-black rounded-[10px] max-w-[300px] w-full mx-auto">
      <img src={image} alt={descimage} className="w-full h-[280px] object-contain" />
      <h3 className="text-white text-[25px] leading-[1.3] font-['Segoe_UI',Tahoma,Geneva,Verdana,sans-serif]">
        {title}
      </h3>
      <p className="text-white text-xl font-semibold font-['Segoe_UI',Tahoma,Geneva,Verdana,sans-serif]">
        R${price}
      </p>
    </div>
  )
}
