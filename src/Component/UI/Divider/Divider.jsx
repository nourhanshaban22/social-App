
export default function Divider({text,classname}) {
  return <>
  <div className={`${classname} relative seperator text-sm text-gray-400 text-center before:w-1/3 before:h-px before:bg-linear-to-r before:from-transparent before:via-gray-500 before:to-transparent  before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2   
    after:w-1/3 after:h-px after:bg-linear-to-r after:from-transparent after:via-gray-500 after:to-transparent  after:absolute after:right-0 after:top-1/2 after:-translate-y-1/2`}>
        {text}
         </div>
  </>
}
