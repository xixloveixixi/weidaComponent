import { type FC, useEffect, useRef, useState } from "react";
import useStyles from "./styles";
import type { ComponentProps } from "./types";
import * as echarts from "echarts";

const Component: FC<ComponentProps> = (props) => {
  const { styles } = useStyles();
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);
  const {dataSourceData} = props;
  const [activeTab, setActiveTab] = useState<string>("cu");
  console.log('dataSourceData' , dataSourceData)
  
  // 获取处理后的数据源
  const getProcessedData = () => {
    console.log('处理数据前的dataSourceData:', dataSourceData);
    
    // 根据用户提供的数据格式进行调整
    // dataSourceData可能是直接包含rawChartData对象的数组
    let rawChartData = [];
    
    if (!dataSourceData) {
      console.log('dataSourceData为空');
      return {
        months: [],
        data: []
      };
    }
    
    // 检查dataSourceData是否为数组
    if (Array.isArray(dataSourceData)) {
      // 如果是数组，直接使用（根据用户描述的数据格式）
      rawChartData = dataSourceData;
    } else if (Array.isArray(dataSourceData.rawChartData)) {
      // 如果有rawChartData属性且是数组，使用它
      rawChartData = dataSourceData.rawChartData;
    } else {
      console.log('dataSourceData格式不符合预期');
      return {
        months: [],
        data: []
      };
    }
    
    console.log('处理后的rawChartData:', rawChartData);
    
    // 从rawChartData中提取月份标签
    const months = rawChartData.map(item => item.month || '未知月份');
    
    console.log('提取的月份标签:', months);
    
    return {
      months,
      data: rawChartData
    };
  };

  // 初始化图表实例
  useEffect(() => {
    if (chartRef.current) {
      chartInstance.current = echarts.init(chartRef.current);
    }
  }, []);

  // 渲染图表
  useEffect(() => {
    if (chartRef.current && chartInstance.current) {
      const renderChart = () => {
        console.log('开始渲染图表');
        // 使用处理后的数据源替代mockData
        const oreData = getProcessedData();
        console.log('渲染用的oreData:', oreData);
        
        if (!oreData || oreData.data.length === 0) {
          console.log('没有可渲染的数据');
          return;
        }
        
        const monthLabels = oreData.months;
        console.log('渲染用的月份标签:', monthLabels);
        
        // 图例数据 - 使用系列一、系列二、系列三
        const legendData = ['系列一', '系列二', '系列三'];
        
        // 根据不同的tab选择显示的数据类型
        const getDataKey = () => {
          switch(activeTab) {
            case 'cu':
              return 'Cu品位';
            case 'co':
              return 'Co品位';
            case 'cuReserve':
              return 'Cu回收率';
            case 'coReserve':
              return 'Co回收率';
            default:
              return 'Cu品位';
          }
        };
        
        const dataKey = getDataKey();
        
        // 系列数据 - 柱状图
        const series = legendData.map((legendName, index) => {
          // 从rawChartData中获取对应系列的数据
          const seriesData = oreData.data.map(item => {
            const seriesData = item[legendName];
            return seriesData ? seriesData[dataKey] || 0 : 0;
          });
          
          return ({
            name: legendName,
            type: 'bar', // 柱状图
            data: seriesData,
            // 设置柱子宽度
            barWidth: '20%',
            // 设置动画
            animationDuration: 1000,
            animationEasing: 'cubicOut',
            // 设置颜色
            itemStyle: {
              // 根据系列名称设置不同的颜色
              color: function(params: any) {
                // 创建渐变色实例
                const createGradient = (color1: string, color2: string, color3?: string) => {
                  const colors = [
                    { offset: 0, color: color1 }
                  ];
                  
                  if (color3) {
                    // 三个颜色点的渐变
                    colors.push(
                      { offset: 0.5, color: color2 },
                      { offset: 1, color: color3 }
                    );
                  } else {
                    // 两个颜色点的渐变
                    colors.push({ offset: 1, color: color2 });
                  }
                  
                  return new echarts.graphic.LinearGradient(0, 0, 0, 1, colors);
                };
                
                // 根据不同系列设置不同的渐变色
                if (legendName === '系列一') {
                  // 使用三个颜色点的渐变：#B0DAFF、#6CB4DD、#5183A4BA（73%透明度）
                  return createGradient('#6AC5F7', '#2CB3FF');
                } else if (legendName === '系列二') {
                  return createGradient('#EAFFE2', '#2FFF92');
                } else if (legendName === '系列三') {
                  return createGradient('#FCE9C5', '#EF9C00');
                }
                return '#83BCFF'; // 默认颜色
              },
              // 移除圆角，设置为方形柱状图
              borderRadius: [0, 0, 0, 0]
            }
          });
        });

        const option = {
          backgroundColor: 'transparent',
          // 设置颜色数组，确保图例显示与柱状图对应的颜色
          color: [
            '#6AC5F7', // 系列一的主色调
            '#97DAB7', // 系列二的主色调
            '#EF9C00', // 系列三的主色调
            '#83BCFF'  // 默认颜色
          ],
          tooltip: {
            trigger: 'axis',
            axisPointer: {
              type: 'shadow'
            },
          },
          legend: {
            data: legendData,
            textStyle: {
              color: '#47FFF0',
              fontSize: 12,
              fontFamily: '普惠体'
            },
            top: '3%', 
            right: '5%', // 图例放在右边
            selectedMode: false, // 禁用点击
            orient: 'horizontal', // 水平排列
            itemWidth: 8, // 进一步减小图例项宽度
            itemHeight: 8, // 进一步减小图例项高度
            itemGap: 20, // 进一步减小间距
            // 使用自定义图例图标样式，为每个系列设置对应的颜色
            formatter: (name: string) => name,
            // 图例项样式配置
            itemStyle: {
              borderRadius: 4
            }
          },
          // 动画配置
          animation: true,
          animationDuration: 1000,
          animationEasing: 'elasticOut',
          animationDelay: function(idx: number) {
            return idx * 50;
          },
          animationDurationUpdate: 750,
          grid: {
              left: '3%',
              right: '0%',
              bottom: '3%',
              top: '20%', // 进一步增加顶部边距
              containLabel: true
            },
          xAxis: [
            {
              type: 'category',
              data: monthLabels,
              axisLine: {
                lineStyle: {
                  color: '#D8F0FFCC',
                  type: 'solid'
                }
              },
              axisLabel: {
                color: '#47FFF0',
                fontSize: 12,
                fontFamily: '普惠体'
              }
            }
          ],
          yAxis: [
            {
              type: 'value',
              nameTextStyle: {
                color: '#47FFF0',
                fontSize: 12,
                fontFamily: '普惠体'
              },
              nameGap: 10,
              axisLine: {
                lineStyle: {
                  color: '#D8F0FFCC'
                }
              },
              splitLine: {
                show: true,
                lineStyle: {
                  color: '#D8F0FF66',
                  type: 'dashed'
                }
              },
              // 简化Y轴配置，确保正常显示
              min: 0,
              max: function() {
                const dataKey = getDataKey();
                // 获取所有数据的最大值
                let maxValue = 0;
                oreData.data.forEach(item => {
                  // 遍历所有系列
                  legendData.forEach(legendName => {
                    if (item[legendName]) {
                      const value = item[legendName][dataKey] || 0;
                      maxValue = Math.max(maxValue, value);
                    }
                  });
                });
                
                console.log(`数据类型: ${dataKey}, 最大值: ${maxValue}`);
                
                // 根据数据类型使用简单的余量
                if (dataKey.includes('品位')) {
                  // 品位数据使用固定的1.2倍余量
                  return maxValue * 1.2;
                } else {
                  // 回收率数据处理
                  return maxValue > 90 ? 100 : maxValue * 1.1;
                }
              },
              splitNumber: 6,
              axisTick: {
                show: true,
                interval: 0
              },
              // Y轴顶部添加百分号
              name: '(%)',
              nameTextStyle: {
                color: '#47FFF0',
                fontSize: 12,
                padding: [0, 0, 0, 0],
                fontFamily: '普惠体'
              },
              axisLabel: {
                color: '#47FFF0',
                fontSize: 12,
                interval: 0,
                fontFamily: '普惠体',
                // 简化格式化逻辑
                formatter: function(value: number) {
                  const dataKey = getDataKey();
                  if (dataKey.includes('品位')) {
                    // 品位数据显示到小数点后三位
                    return `${value.toFixed(3)}`;
                  } else {
                    // 回收率等数据显示整数百分比
                    return `${value.toFixed(0)}`;
                  }
                }
              }
            }
          ],
          series: series
        };

        chartInstance.current?.setOption(option, true);


      }

      renderChart();
    }
  }, [activeTab, dataSourceData]);

  // 窗口大小变化处理
  useEffect(() => {
    const handleResize = () => {
      chartInstance.current?.resize();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chartInstance.current?.dispose();
    };
  }, []);

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
  };

  return (
    <div className={styles.container}>
      <div className={styles.menu}>
        <div 
          className={`${styles.menuItemCu} ${activeTab === 'cu' && styles.menuItemCuSelected}`}
          onClick={() => handleTabClick('cu')}
        ></div>
        <div 
          className={`${styles.menuItemCo} ${activeTab === 'co' && styles.menuItemCoSelected}`}
          onClick={() => handleTabClick('co')}
        ></div>
        <div 
          className={`${styles.menuItemCuReserve} ${activeTab === 'cuReserve' && styles.menuItemCuReserveSelected}`}
          onClick={() => handleTabClick('cuReserve')}
        ></div>
         <div 
          className={`${styles.menuItemCoReserve} ${activeTab === 'coReserve' && styles.menuItemCoReserveSelected}`}
          onClick={() => handleTabClick('coReserve')}
        ></div>
      </div>
      
      <div className={styles.chartContainer}>
        <div ref={chartRef} className={styles.chart}></div>
      </div>
    </div>
  );
};

export default Component;
