import { createStyles } from 'antd-style'
import ylBg from '../assets/钴 线 二-def.png'
import ylBgHover from '../assets/钴 线 二-select.png'
import tx1Bg from '../assets/铜线一-def.png'
import tx1BgHover from '../assets/铜线一-select.png'
import tx2Bg from '../assets/铜线二--def.png'
import tx2BgHover from '../assets/铜线二-select.png'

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
      flex-direction: column;
      justify-content: flex-start;
      align-items: center;
      gap: 12px;
      position: absolute;
      top: 50%;
      transform: translateY(-45%);
      width: 21px;
    `,
    menuItemYl:css`
      width: 21px;
      height: 52px;
      line-height: 52px;
      text-align: center;
      cursor: pointer;
      background-image: url(${ylBg});
      background-size: cover;
      background-position: center;
    `,
    menuItemYlSelected:css`
      background-image: url(${ylBgHover});
      background-size: cover;
      background-position: center;
    `,
    menuItemTx1:css`
      width: 21px;
      height: 52px;
      line-height: 52px;
      text-align: center;
      cursor: pointer;
      background-image: url(${tx1Bg});
      background-size: cover;
      background-position: center;
    `,
    menuItemTx1Selected:css`
      background-image: url(${tx1BgHover});
      background-size: cover;
      background-position: center;
    `,
    menuItemTx2:css`
      width: 21px;
      height: 52px;
      line-height: 52px;
      text-align: center;
      cursor: pointer;
      background-image: url(${tx2Bg});
      background-size: cover;
      background-position: center;
    `,
    menuItemTx2Selected:css`
      background-image: url(${tx2BgHover});
      background-size: cover;
      background-position: center;
    `,
    chartContainer:css`
      position: absolute;
      left: 30px;
      top: 0;
      right: 0;
      bottom: 0;
      padding: 10px;
      width:369px ;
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
