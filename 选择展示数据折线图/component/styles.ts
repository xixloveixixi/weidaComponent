import { createStyles } from "antd-style";
const useStyles = createStyles(
  ({ cx, css, prefixCls, token, responsive }, props: any) => {
    /**
     * 🚀 xs: 575
     * 🚀 sm: 767
     * 🚀 md: 991
     * 🚀 lg: 1199
     * 🚀 xl: 1599
     * 🚀 xxl: 1600
     * */
    return {
      ContentTop: css`
        padding: 12px 10px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        color: #c0c2c4;
        font-size: 14px;
      `,
      Col: css`
        display: flex;
        align-items: center;
      `,
      ColSpan: css`
        margin-right: 5px;
        height: 24px;
        line-height: 24px;
      `,
      flexContainer: css`
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 12px; // 保持原有的行间距
      `,

      flexItem: css`
        display: flex;
        align-items: center;
        width: 45%; // 根据需要调整宽度
      `,

      flexItemRight: css`
        display: flex;
        align-items: center;
        width: 55%; // 根据需要调整宽度
      `,
      DropdownMenu: css`
        .graphic-ant-dropdown {
          background-color: rgb(36, 54, 76) !important;
          border-radius: 0 !important;
          /* 这里不需要设置高度，因为这是整个下拉容器 */
        }
        .graphic-ant-dropdown-menu-root,
        .graphic-ant-dropdown-menu {
          background-color: rgb(36, 54, 76) !important;
          border: 0.4px solid #7ec2ff !important;
          color: #c0c2c4 !important;
          border-radius: 0 !important;
          max-height: 170px !important;
          overflow-y: auto !important;

          /* 添加滚动条样式 */
          &::-webkit-scrollbar {
            width: 8px !important;
          }

          &::-webkit-scrollbar-track {
            background: rgba(36, 68, 110, 0.82) !important;
          }

          &::-webkit-scrollbar-thumb {
            background-color: rgb(167, 222, 255) !important;
            border-radius: 4px !important;
          }
        }
        .ant-dropdown-menu-item {
          background-color: rgb(36, 54, 76) !important;
          height: 25px !important;
          line-height: 25px !important;
          padding: 0 20px !important;
          margin: 0 !important;
        }
        .graphic-ant-dropdown-menu-title-content {
          color: #c0c2c4 !important;
          &:hover {
            background-color: rgba(167, 222, 255, 0.1) !important;
            color: #7ec2ff !important;
          }
        }
      `,
      DropdownButton: css`
        width: 296px;
        height: 24px;
        background-color: rgba(36, 68, 110, 0.82);
        cursor: pointer;
        border: 0.4px solid #7ec2ff;
        margin: 4px;
        padding: 0 10px;
        text-align: left;
        display: inline-flex;
        align-items: center;
        justify-content: space-between;
        box-sizing: border-box;
        color: #c0c2c4;
        border-radius: 3px;

        &::after {
          content: "▼";
          font-size: 13px;
          margin-right: 8px;
          color: #7ec2ff;
        }
      `,
      TimePicker: css`
        width: 350px;
        height: 24px;
        background-color: rgba(36, 68, 110, 0.82);
        color: #c0c2c4; /* 修改为要求的字体颜色 */
        cursor: pointer;
        border: 0.4px solid #7ec2ff;
        margin: 4px;
        border-radius: 3px;

        .graphic-ant-picker-input input,
        .graphic-ant-picker-input-active input,
        .graphic-ant-picker-input-placeholder input {
          color: #c0c2c4 !important; /* 输入框文本颜色 */
        }

        /* 修复placeholder颜色 */
        .graphic-ant-picker-input input::placeholder,
        .graphic-ant-picker-input-active input::placeholder,
        .graphic-ant-picker-input-placeholder input::placeholder {
          color: #c0c2c4 !important; /* 占位符文本颜色 */
        }

        /* 确保聚焦和悬停状态下的颜色一致 */
        .graphic-ant-picker-input input:focus,
        .graphic-ant-picker-input-active input:focus {
          color: #c0c2c4 !important;
        }
        .graphic-ant-picker-time-panel-cell-selected
          .graphic-ant-picker-time-panel-cell-inner {
          color: #c0c2c4 !important;
          background-color: #1b293b;
        }

        .graphic-ant-picker-range-separator span[role="img"] svg {
          fill: #c0c2c4 !important;
          color: #c0c2c4 !important;
          stroke: #c0c2c4 !important; /* 添加stroke属性确保线条也变色 */
        }
        .graphic-ant-picker-range-arrow {
          display: none !important; /* 完全隐藏箭头容器 */
          width: 0 !important;
          height: 0 !important;
          opacity: 0 !important;
          visibility: hidden !important;
        }

        /* 同时针对伪元素设置样式 */
        .graphic-ant-picker-range-arrow::before,
        .graphic-ant-picker-range-arrow::after {
          display: none !important;
          content: none !important;
          width: 0 !important;
          height: 0 !important;
        }

        /* 添加更具体的选择器以确保样式优先级 */
        .graphic-ant-picker-range-wrapper .graphic-ant-picker-range-arrow {
          display: none !important;
        }

        /* 确保即使有内联样式也能被覆盖 */
        .graphic-ant-picker-range-arrow[style] {
          display: none !important !important;
          inset-inline-start: 0 !important !important;
        }
      `,
      TimePickerPanel: css`
        /* 隐藏日期选择器单元格的伪元素 */
        .graphic-ant-picker-cell-range-start::before,
        .graphic-ant-picker-cell-range-end::before,
        .graphic-ant-picker-cell-range-middle::before,
        .graphic-ant-picker-cell::before {
          display: none !important;
        }
       .graphic-ant-picker-panel-container 
       .graphic-ant-picker-datetime-panel-container{
          border: 0.4px solid #7ec2ff !important;

       }
       
        /* 其他现有样式保持不变 */
        /* 主面板容器样式 */
        .graphic-ant-picker-panel {
          background-color: #1b293b !important;
          border: 1px solid #7ec2ff !important; /* 增加边框宽度到1px */
          border-bottom: 0 !important;
          border-radius: 0 !important; /* 确保没有圆角影响 */
          box-shadow: none !important; /* 移除可能遮挡边框的阴影 */
          /* border-right: 0.2px solid #7ec2ff !important; */
        }
        /* 同时加强外层容器的边框 */
        .graphic-ant-picker-panel-container,
        .graphic-ant-picker-datetime-panel-container {
          border: 1px solid #7ec2ff !important;
          border-radius: 0 !important;
        }
        .graphic-ant-picker-time-panel-cell {
          background-color: rgba(36, 68, 110, 0.82) !important;

          /* 移除默认高亮效果 */
          &:hover,
          &:focus {
            background-color: rgba(36, 68, 110, 0.82) !important;
          }
        }
        .graphic-ant-picker-cell-inner {
          &:hover,
          &:focus {
            background-color: #7ec2ff !important;
            color: #000 !important;
          }
        }
        .graphic-ant-picker-cell-selected .graphic-ant-picker-cell-inner,
        .graphic-ant-picker-cell-range-end .graphic-ant-picker-cell-inner,
        .graphic-ant-picker-cell-range-hover-end
          .graphic-ant-picker-cell-inner {
          background-color: #7ec2ff !important;
          color: #000 !important;
        }
        .graphic-ant-picker-range-arrow {
          display: none !important; /* 完全隐藏箭头容器 */
          width: 0 !important;
          height: 0 !important;
          opacity: 0 !important;
          visibility: hidden !important;
        }

        /* 同时针对伪元素设置样式 */
        .graphic-ant-picker-range-arrow::before,
        .graphic-ant-picker-range-arrow::after {
          display: none !important;
          content: none !important;
          width: 0 !important;
          height: 0 !important;
        }

        /* 添加更具体的选择器以确保样式优先级 */
        .graphic-ant-picker-range-wrapper .graphic-ant-picker-range-arrow {
          display: none !important;
        }

        /* 确保即使有内联样式也能被覆盖 */
        .graphic-ant-picker-range-arrow[style] {
          display: none !important !important;
          inset-inline-start: 0 !important !important;
        }

        .graphic-ant-picker-time-panel-cell-inner {
          color: #c0c2c4 !important;
           background-color: #1B293B!important;
          /* background-color: #1b293b !important; */
        }
        .graphic-ant-picker-time-panel-column {
              background-color: #1B293B!important;
            }
            
            /* 修复时分秒选中状态的高亮样式 - 增加优先级 */
            .graphic-ant-picker-time-panel-cell.graphic-ant-picker-time-panel-cell-selected {
               background-color: #7ec2ff !important;
              color: #000 !important;
              z-index: 999 !important; /* 大幅提高z-index */
              
            }
            
            /* 确保内部文本也正确显示 */
            .graphic-ant-picker-time-panel-cell-selected .graphic-ant-picker-time-panel-cell-inner {
              color: #000 !important;
              background-color: transparent !important; /* 确保文本区域不覆盖背景 */
              
            }
            
            /* 可选：添加悬浮状态的样式 */
            .graphic-ant-picker-time-panel-cell:hover:not(.graphic-ant-picker-time-panel-cell-selected) {
              background-color: rgba(64, 169, 255, 0.2) !important; /* 增加透明度到0.2，使颜色更明显 */
              color: #ffffff !important; /* 同时改变文字颜色，增强对比度 */
            }
            
            /* 确保悬浮时内部文本也有对应的样式 */
            .graphic-ant-picker-time-panel-cell:hover:not(.graphic-ant-picker-time-panel-cell-selected) .graphic-ant-picker-time-panel-cell-inner {
              color: #ffffff !important;
              background-color: transparent !important;
            }
          


        .graphic-ant-picker-header {
          color: #1b293b !important;
          /* border-right: 0.4px solid #7ec2ff !important; */
        }
        .graphic-ant-picker-header {
          color: #1b293b !important;
        }
        .graphic-ant-picker-date-panel .graphic-ant-picker-header {
          border-right: 0.4px solid #7ec2ff !important;
        }
        .graphic-ant-picker-body {
          border-right: 0.4px solid #7ec2ff !important;
        }

        /* 同时为整个分隔符元素添加样式 */
        .graphic-ant-picker-separator {
          color: red !important;
          font-size: 16px !important; /* 可以调整大小以确保可见 */
        }

        /* 箭头按钮样式 */
        .graphic-ant-picker-header-prev-btn,
        .graphic-ant-picker-header-next-btn {
          color: #c0c2c4 !important;
        }

        /* 单元格样式 */
        .graphic-ant-picker-cell {
          background-color: #1b293b !important;
        }

        /* 单元格内部文本样式 */
        .graphic-ant-picker-cell-inner {
          color: #c0c2c4 !important;
          background-color: #1b293b !important;
        }

        /* 头部样式 */
        .graphic-ant-picker-header {
          color: transparent !important;
          border-bottom: 0.4px solid #7ec2ff !important;
        }

        /* 年份和月份按钮 */
        .graphic-ant-picker-year-btn,
        .graphic-ant-picker-month-btn {
          color: #c0c2c4 !important;
        }
        .graphic-ant-picker-content {
          color: #c0c2c4 !important;
        }

        /* 星期标题样式 */
        .graphic-ant-picker-content th {
          color: #c0c2c4 !important;
        }
        /* 底部部分 */
        .graphic-ant-picker-ranges {
            background-color: #1b293b !important;
            border-top: 0.4px solid #7ec2ff !important;
            border-bottom: 0.4px solid #7ec2ff !important;
          .graphic-ant-btn {
            background-color: #1b293b !important;
            color: #c0c2c4 !important;
          }
        }
      `,
    };
  }
);
export default useStyles;
