import { AiOutlineFileProtect } from "react-icons/ai"
import { FaToolbox } from "react-icons/fa6"
import { MdLocalShipping, MdPedalBike } from "react-icons/md"

export const FeatureGrid = () => {
  return (
    <div className="grid grid-cols-2 gap-8 mt-6 mb-16 lg:grid-cols-4 lg:gap-5">
      <div className="flex items-center gap-6">
        <MdPedalBike size={40} className="text-slate-600" />
        <div className="space-y-1">
          <p className="font-semibold font-montserrat">Calidad garantizada</p>
          <p className="font-openSans text-sm">Con lo mejor del mercado </p>
        </div>
      </div>
      <div className="flex items-center gap-6">
        <MdLocalShipping size={40} className="text-slate-600" />
        <div className="space-y-1">
          <p className="font-semibold font-montserrat">Despacho a domicilio</p>
          <p className="font-openSans text-sm">En todas nuestras bicicletas</p>
        </div>
      </div>
      <div className="flex items-center gap-6">
        <FaToolbox size={40} className="text-slate-600" />
        <div className="space-y-1">
          <p className="font-semibold font-montserrat">Servicios tecnico</p>
          <p className="font-openSans text-sm">disponible para cualquier bicicleta</p>
        </div>
      </div>
      <div className="flex items-center gap-6">
        <AiOutlineFileProtect size={40} className="text-slate-600" />
        <div className="space-y-1">
          <p className="font-semibold font-montserrat">Garantia por un año</p>
          <p className="font-openSans text-sm">Desde el día de tu compra</p>
        </div>
      </div>
    </div>
  )
}
