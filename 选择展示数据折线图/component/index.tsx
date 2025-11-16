// 第1-7行修改为：
import { useEffect, useState, type FC, useRef } from "react";
import { Col, Dropdown, Modal, Row, DatePicker } from 'antd';
import * as echarts from 'echarts';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import weekday from 'dayjs/plugin/weekday';
import localeData from 'dayjs/plugin/localeData';
import 'dayjs/locale/zh-cn';

dayjs.extend(customParseFormat);
dayjs.extend(weekday);
dayjs.extend(localeData);
dayjs.locale('en');
import useStyles from "./styles";
import type { ComponentProps } from "./types";
import deleteIcon from '@/assets/Frame.png';
import titleIcon from '@/assets/图标.png';

const Component: FC<ComponentProps> = (props) => {
  const {extraDataSourceData, dataSourceData} = props;
  const { styles } = useStyles();
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);
  const RangePicker = DatePicker.RangePicker;
  
   const [selectedDates, setSelectedDates] = useState<[dayjs.Dayjs, dayjs.Dayjs]>(() => {
     try {
       const dateRange = extraDataSourceData?.rawChartData?.[0]?.dateRange;
       // 处理对象格式的dateRange {startDate, endDate}
       if (dateRange && typeof dateRange === 'object' && dateRange.startDate && dateRange.endDate) {
         return [dayjs(dateRange.startDate), dayjs(dateRange.endDate)];
       }
       else if (dateRange && Array.isArray(dateRange) && dateRange.length >= 2) {
         return [dayjs(dateRange[0]), dayjs(dateRange[1])];
       }
     } catch (error) {
       console.error('初始化日期错误:', error);
     }
     // 默认返回今天的日期
     return [dayjs(), dayjs()];
   });
   const [selectedIndicator, setSelectedIndicator] = useState(() => {
      return extraDataSourceData?.rawChartData?.[0]?.selectedIndicatorName || '';
    });
   
   // 当数据源更新时，同步更新选中的指标和时间
   useEffect(() => {
     if (extraDataSourceData?.rawChartData?.[0]) {
       // 同步选中的指标
       if (extraDataSourceData.rawChartData[0].selectedIndicatorName) {
         setSelectedIndicator(extraDataSourceData.rawChartData[0].selectedIndicatorName);
       }
       
       // 同步时间范围
       const dateRange = extraDataSourceData?.rawChartData?.[0].dateRange;
       try {
         // 处理对象格式的dateRange {startDate, endDate}
         if (dateRange && typeof dateRange === 'object' && dateRange.startDate && dateRange.endDate) {
           setSelectedDates([dayjs(dateRange.startDate), dayjs(dateRange.endDate)]);
         }
         // 兼容数组格式的dateRange
         else if (dateRange && Array.isArray(dateRange) && dateRange.length >= 2) {
           setSelectedDates([dayjs(dateRange[0]), dayjs(dateRange[1])]);
         }
       } catch (error) {
         console.error('日期格式化错误:', error);
       }
     }
   }, [extraDataSourceData]);
   
   // 初始化时也使用正确的dateRange格式
   useEffect(() => {
     try {
       const dateRange = extraDataSourceData?.rawChartData?.[0]?.dateRange;
       if (dateRange && typeof dateRange === 'object' && dateRange.startDate && dateRange.endDate) {
         setSelectedDates([dayjs(dateRange.startDate), dayjs(dateRange.endDate)]);
       }
     } catch (error) {
       console.error('初始化日期错误:', error);
     }
   }, []);
  
   const [popTitle, setPopTitle] = useState('');
   const [popVisible, setPopVisible] = useState(false);
   const [rightData, setRightData] = useState('1234');
   // 安全获取指标名称列表
   const indicatorNames = extraDataSourceData?.rawChartData?.[0]?.indicatorNames || [];
   const menuItems = indicatorNames.map((item: any) => ({
     label: item,
     key: item,
   }));
   console.log('extraDataSourceData', extraDataSourceData);
  
  // 安全获取数据并确保是数组类型
   let dateList: string[] = [];
   let valueList: number[] = [];
   
   try {
     // 获取原始数据
     const rawData = dataSourceData?.rawChartData || [];
     // 检查数据结构并提取数据
     if (Array.isArray(rawData)) {
       // 如果rawData是数组，尝试从每个元素中提取日期和值
       dateList = rawData.map((item: any) => {
         // 支持多种可能的日期字段
         return String(item?.date || item?.Date || item?.time || item?.Time || item?.[0] || '');
       }).filter(Boolean);
       
       valueList = rawData.map((item: any) => {
         // 支持多种可能的值字段，添加'num'字段以匹配用户数据格式
         return Number(item?.num || 0);
       }).filter(val => !isNaN(val));
     }
   } catch (error) {
     console.error('数据处理错误:', error);
     dateList = [];
     valueList = [];
   }
  const handleShowPop = (e: CustomEvent) => {
    const { data } = e.detail;
    if (data) {
      setRightData(data.rightData);
      // 根据fileSuffix判断是横屏还是竖屏弹窗
      let str = data.leftData + data.rightData;
      setPopTitle(str);
      setPopVisible(true);
    }
  };

  // 处理弹窗关闭
  const handlePopCancel = () => {
    setPopVisible(false);
    setPopTitle('');
  };

  // 监听事件和初始化搜索
  useEffect(() => {
    // 添加事件监听
    document.addEventListener("showProductionQuantityPop", handleShowPop);

    // 清理函数
    return () => {
      document.removeEventListener("showProductionQuantityPop", handleShowPop);
    };
  }, []);
  
  // 初始化和更新图表
  useEffect(() => {
    
    // 只要有图表容器就初始化图表
    if (chartRef.current) {
      try {
        // 初始化图表实例
        if (!chartInstance.current) {
          chartInstance.current = echarts.init(chartRef.current);
        }
        
        // 设置图表配置
        const option = {
          textStyle: {
            color: '#C0C2C4'
          },
          
          // 简化的visualMap配置
          visualMap: [
            {
              show: false,
              type: 'continuous',
              seriesIndex: 0,
              min: valueList.length > 0 ? Math.min(...valueList) : 0,
              max: valueList.length > 0 ? Math.max(...valueList) : 400
            }
          ],

          xAxis: [
            {
              data: dateList,
              axisLine: {
                lineStyle: {
                  color: '#7EC2FF'
                }
              },
              axisLabel: {
                color: '#C0C2C4',
                rotate: 45
              }
            }
          ],
          yAxis: [
            {
              name: rightData,  // 添加纵坐标名称
              nameTextStyle: {
                color: '#C0C2C4',  // 设置名称文字颜色
                padding: [0, 0, 0, 0]  // 调整名称位置
              },
              axisLine: {
                lineStyle: {
                  color: '#7EC2FF'
                }
              },
              axisLabel: {
                color: '#C0C2C4'
              },
              splitLine: {
                lineStyle: {
                  color: 'rgba(126, 194, 255, 0.2)'
                }
              }
            }
          ],
          grid: [
            {
              bottom: '20%',
              left: '10%',
              right: '10%',
            }
          ],
          series: [
            {
              type: 'line',
              showSymbol: false,
              data: valueList,
              lineStyle: {
                width: 3,
                // 使用渐变色
                color: 'rgb(0, 255, 255)'
              },
            }
          ]
        };
        
        // 设置图表选项
        chartInstance.current.setOption(option);
      } catch (error) {
        console.error('图表渲染错误:', error);
      }
    }
    
    // 响应式调整
    const handleResize = () => {
      if (chartInstance.current && chartRef.current) {
        chartInstance.current.resize();
      }
    };
    
    window.addEventListener('resize', handleResize);
    
    // 清理函数
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [popTitle, dateList, valueList, rightData]);
  
  // 组件卸载时销毁图表
  // 组件卸载时销毁图表
  useEffect(() => {
    return () => {
      if (chartInstance.current) {
        chartInstance.current.dispose();
        chartInstance.current = null;
      }
    };
  }, []);
  

  
  return (
    <>
      <Modal
        visible={popVisible}
        onCancel={handlePopCancel}
        footer={null}
        title={null} // 隐藏默认标题栏
        width={'1049px'}  // 设置宽度为631px
        height={'662px'} // 设置高度为809px
        centered
        maskClosable={true}
        style={{
          maxWidth: '100%',
          padding: '0',
          margin: '0',
          border: 'none',
          borderRadius: '0',
          backgroundColor: 'rgba(27, 42, 60, 0.96)', // 设置弹窗背景色为#1B2A3CF5 96%透明度
        }}
        bodyStyle={{
          padding: '0',
          margin: '0',
          overflow: 'hidden',
          height: '662px',  // 设置body高度以适应Modal
          display: 'flex',  // 使用flex布局
          flexDirection: 'column',  // 垂直排列
          backgroundColor: 'rgba(27, 42, 60, 0.96)', // 设置内容区域背景色
        }}
        wrapperStyle={{
          padding: '0',
          margin: '0',
          height: '662px',  // 设置wrapper高度
          width: '1049px',   // 设置wrapper宽度
          backgroundColor: 'rgba(27, 42, 60, 0.96)', // 设置包装器背景色
        }}
        rootStyle={{
          overflow: 'hidden',  // 防止根容器出现滚动条
          backgroundColor: 'rgba(27, 42, 60, 0.96)', // 设置根容器背景色
        }}
      >
        {/* 自定义标题区域 */}
        <div style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '12px 16px',
          backgroundColor: 'rgba(27, 42, 60, 0.96)', // 设置标题栏背景色为#1B2A3CF5 96%透明度
          margin: '0',
          flexShrink: 0,  // 固定标题栏高度
        }}>
          <div style={{
            margin: '0',
            display: 'flex',
            alignItems: 'center', // 确保父容器内元素垂直居中
            lineHeight: '1', // 设置行高为1，避免额外空间
          }}>
            <span style={{
              marginRight: '8px',
              width: '20px',
              height: '20px',
              display: 'flex', // 确保span容器内的图片居中
              alignItems: 'center',
              justifyContent: 'center',
              lineHeight: '1',
            }}>
              {/* 为图片添加样式确保垂直对齐 */}
              <img 
                src={titleIcon} 
                alt="" 
                style={{ 
                  width: '100%', 
                  height: '100%',
                  objectFit: 'contain', // 保持图片比例
                  verticalAlign: 'middle', // 确保垂直对齐
                }} 
              />
            </span>
            <div style={{
              fontSize: '20px',
              fontWeight: '600',
              margin: '0',
              lineHeight: '1', // 设置行高为1，与图标对齐
              // 修复文本渐变效果
              background: 'linear-gradient(#FFFFFF 0%, #AED1F1 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }}>
              {popTitle}
            </div>  
          </div>
          <img 
            src={deleteIcon} 
            alt="关闭" 
            style={{ width: '24px', height: '24px', cursor: 'pointer' }}
            onClick={handlePopCancel}
          />
        </div>
        
        {/* 内容区域 */}
        <div style={{ 
          padding: '0', 
          margin: '0 30px', 
          width: '100%',
          flex: '1',  // 占据剩余空间
          display: 'flex',  // 使用flex布局
          flexDirection: 'column',  // 垂直排列
          color: '#C0C2C4',
          backgroundColor: 'rgba(27, 42, 60, 0.96)', // 设置内容区域背景色
        }}>
         {/* 由两部分组成，上面可以进行指标名称和截止时间的选择，下面是数据展示 */}
         <div className={styles.flexContainer}>
           <div className={styles.flexItem}>
             <span className={styles.ColSpan}>
               指标名称:
             </span>
             <Dropdown
               menu={{
                 items: menuItems.map(item => ({
                   ...item,
                   onClick: () => setSelectedIndicator(item?.label || '')
                 }))
               }}
               overlayClassName={styles.DropdownMenu}
               >
               <button className={styles.DropdownButton}>
                 {selectedIndicator || '请选择指标'}
               </button>
             </Dropdown>
           </div>
           <div className={styles.flexItemRight}>
             <span className={styles.ColSpan}>
               起止时间:
             </span>
             <RangePicker
               dropdownClassName={styles.TimePickerPanel}
               className={styles.TimePicker}
               value={selectedDates} // 使用value作为受控组件
               onChange={(dates) => {
                console.log('数据发生变化',dates);
                 if (dates) {
                   setSelectedDates(dates as [dayjs.Dayjs, dayjs.Dayjs]);
                 }
               }}
               showTime={{
                 format: 'HH:mm:ss',
                 defaultValue: [dayjs().hour(0).minute(0).second(0), dayjs().hour(23).minute(59).second(59)]
               }}
               showFooter={false}
               style={{
                 backgroundColor: 'rgba(36, 68, 110, 0.82)',
                 color: '#C0C2C4',
               }}
             />
           </div>
         </div>
         
         {/* ECharts图表容器 */}
         <div 
           ref={chartRef}
           style={{ 
             flex: 1, 
             width: '100%',
             minHeight: 0,
             marginTop: 20
           }}
         />
        </div>
      </Modal>
    </>
  );
};

export default Component;
