import { createStyles } from 'antd-style'
import CuDef from '../assets/Cu品位-def.png'
import CuSel from '../assets/Cu品位-sel.png'
import CoDef from '../assets/Co品位-def.png'
import CoSel from '../assets/Co品位-sel.png'
import CuReserveDef from '../assets/Cu回收率-def.png'
import CuReserveSel from '../assets/Cu回收率-sel.png'
import CoReserveDef from '../assets/Co回收率-def.png'
import CoReserveSel from '../assets/Co回收率-sel.png'
const useStyles = createStyles(
  ({ cx, css, prefixCls, token, responsive }, props:any) => {
    /**
     * 🚀 xs: 575
     * 🚀 sm: 767
     * 🚀 md: 991
     * 🚀 lg: 1199
     * 🚀 xl: 1599
     * 🚀 xxl: 1600
     * */
    return {
    container:css`
      width: 100%;
      height: 100%;
      background-color: transparent;
      position: relative;
    `,
    menu:css`
      display: flex;
      flex-direction: row;
      justify-content: center;
      align-items: center;
      gap: 12px;
    `,
    menuItemCu:css`
      width: 65px;
      height: 23px;
      line-height: 53px;
      text-align: center;
      cursor: pointer;
      background-image: url(${CuDef});
      background-size: cover;
      background-position: center;
    `,
    menuItemCuSelected:css`
      background-image: url(${CuSel});
      background-size: cover;
      background-position: center;
    `,
    menuItemCo:css`
      width: 65px;
      height: 23px;
      line-height: 53px;
      text-align: center;
      cursor: pointer;
      background-image: url(${CoDef});
      background-size: cover;
      background-position: center;
    `,
    menuItemCoSelected:css`
      background-image: url(${CoSel});
      background-size: cover;
      background-position: center;
    `,
    menuItemCuReserve:css`
      width: 65px;
      height: 23px;
      line-height: 52px;
      text-align: center;
      cursor: pointer;
      background-image: url(${CuReserveDef});
      background-size: cover;
      background-position: center;
    `,
    menuItemCuReserveSelected:css`
      background-image: url(${CuReserveSel});
      background-size: cover;
      background-position: center;
    `,
    menuItemCoReserve:css`
      width: 65px;
      height: 23px;
      line-height: 52px;
      text-align: center;
      cursor: pointer;
      background-image: url(${CoReserveDef});
      background-size: cover;
      background-position: center;
    `,
    menuItemCoReserveSelected:css`
      background-image: url(${CoReserveSel});
      background-size: cover;
      background-position: center;
    `,
    chartContainer:css`
      padding: 10px;
      width:324px ;
      height:255px ;
    `,
    chart:css`
      width: 100%;
      height: 100%;
    `,
    }
  }
)
export default useStyles
