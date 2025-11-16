import { type FC, useEffect, useRef, useState } from "react";
import useStyles from "./styles";
import type { ComponentProps } from "./types";
import * as echarts from "echarts";

const Component: FC<ComponentProps> = (props) => {
  const { styles } = useStyles();
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);
  const [activeTab, setActiveTab] = useState<string>("smelting");
  const [activeLegend, setActiveLegend] = useState<string>('当日Cu浸出率'); // 默认选中第一个图例
  const { dataSourceData } = props;
  // 获取处理后的数据源
  console.log('原始dataSourceData:', dataSourceData);
  // 添加默认的mock数据作为后备，确保即使dataSourceData为空也能显示图表
  const defaultMockData = [
    { "facilityId": "smelting", "date": "2025-09-01", "cuExtractionRate": 93.5, "coExtractionRate": 78.2, "totalCathodeCopper": 742, "s1CathodeCopper": 312, "s1LevelRate": 96.8, "aLevelRate": 94.6 },
  ];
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
        // 优先使用dataSourceData中的rawChartData，如果不存在或为空则使用默认的mock数据
        const rawChartData = dataSourceData?.rawChartData && dataSourceData.rawChartData.length > 0 ? dataSourceData.rawChartData : defaultMockData;
        // 根据activeTab过滤相应设施的数据
        const chartData = rawChartData.filter((item: any) => item.facilityId === activeTab);
        
        if (!chartData || chartData.length === 0) return;

        // 处理横坐标为日期
        const monthLabels = chartData.map((item: any) => item.date.substring(5)); // 只显示月-日
        
        // 图例数据（固定的指标名称）
        const seriesNames = ['当日Cu浸出率', '当日Co浸出率', 'A级率', '阴极铜总入库量', 'S1级阴极铜', 'S1级率'];
        
        // 字段映射表
        const fieldMap: {[key: string]: string} = {
          '当日Cu浸出率': 'cuExtractionRate',
          '当日Co浸出率': 'coExtractionRate',
          'A级率': 'aLevelRate',
          'S1级率': 's1LevelRate',
          '阴极铜总入库量': 'totalCathodeCopper',
          'S1级阴极铜': 's1CathodeCopper'
        };
        
        // 系列数据
        const series = seriesNames.map((seriesName, index) => {
          // 确定指标类型：百分比或数量
          const isPercentage = ['当日Cu浸出率', '当日Co浸出率', 'A级率', 'S1级率'].includes(seriesName);
          
          // 获取对应字段的数据
          const fieldName = fieldMap[seriesName];
          const seriesData = chartData.map((item: any) => item[fieldName] !== undefined ? item[fieldName] : null);
          
          return ({
            name: seriesName,
            type: 'line',
            data: seriesData,
            smooth: true,
            symbol: 'circle',
            symbolSize: 6,
            lineStyle: {
              width: 2,
              color: ['#D3D32A', '#76FF27', '#3BE39D', '#00D5FF', '#FF994D', '#00FFEA'][index]
            },
            itemStyle: {
              color: ['#D3D32A', '#76FF27', '#3BE39D', '#00D5FF', '#FF994D', '#00FFEA'][index]
            },
            // 百分比数据处理
            label: {
              show: false
            },
            yAxisIndex: 0, // 所有数据都使用左侧Y轴
            // 根据数据类型设置tooltip格式
            tooltip: {
              formatter: isPercentage ? 
                function(params) {
                  return `${params.marker}${params.seriesName}: ${params.value}%`;
                } : 
                function(params) {
                  return `${params.marker}${params.seriesName}: ${params.value}`;
                }
            }
          });
        });

        const option = {
          backgroundColor: 'transparent',
          tooltip: {
            trigger: 'axis',
            axisPointer: {
              type: 'cross',
              label: {
                backgroundColor: '#6a7985'
              }
            },
            formatter: function(params: any) {
              if (params && params.length > 0) {
                const param = params[0];
                const value = param.value;
                const suffix = ['S1级率', 'A级率', '当日Cu浸出率', '当日Co浸出率'].includes(param.seriesName) ? '%' : '';
                return param.name + '<br/>' + param.marker + param.seriesName + ': ' + value + suffix;
              }
              return '';
            }
          },
          legend: {
            // 设置固定的图例顺序
            data: ['当日Cu浸出率', '当日Co浸出率', 'A级率', '阴极铜总入库量', 'S1级阴极铜', 'S1级率'],
            textStyle: {
              color: '#47FFF0',
              fontSize: 12,
              align: 'left',
              fontFamily: '普惠体',

            },
            top: 10,
            left: 10, 
            align: 'left', // 设置对齐方式为左对齐
            textVerticalAlign: 'middle', // 确保图例文字与符号垂直对齐
            selectedMode: 'single', // 设置为单选模式
            itemStyle: {
              borderWidth: 1, // 减小边框宽度以节省空间
              borderColor: (params: any) => params.color, // 边框颜色使用系列颜色
              color: '#ffffff' // 内部填充为白色
            },
            symbol: 'circle', // 确保使用圆形标记
            symbolSize: 10, // 设置标记大小
            selected: {
              '当日Cu浸出率': activeLegend === '当日Cu浸出率',
              '当日Co浸出率': activeLegend === '当日Co浸出率',
              'A级率': activeLegend === 'A级率',
              '阴极铜总入库量': activeLegend === '阴极铜总入库量',
              'S1级阴极铜': activeLegend === 'S1级阴极铜',
              'S1级率': activeLegend === 'S1级率'
            },
            orient: 'horizontal', // 水平排列
            itemWidth: 30, 
            itemHeight: 16, 
            itemGap: 15, 
            maxWidth: 190, // 调整最大宽度确保一行显示三个
            // 控制图例换行
            pageButtonPosition: 'end',
            // 设置适当的内边距
            padding: [0, 5],
            // 设置图例最大宽度，强制实现一行三个，总共两行的布局
            maxWidth: '380' // 计算值：(110 + 20) * 3 + 10 = 380
          },
          // 添加图例点击事件
          dataZoom: [],
          animationDurationUpdate: 750,
          grid: {
            left: '3%',
            right: '0%',
            bottom: '3%',
            top: '30%', // 增加顶部空间，避免图例和图表重叠
            containLabel: true
          },
          xAxis: [
            {
              type: 'category',
              boundaryGap: false,
              data: monthLabels,
              axisLine: {
                lineStyle: {
                  color: '##D8F0FFCC',
                  type: 'solid'
                }
              },
              axisLabel: {
                color: '#47FFF0',
                fontSize: 12,
                fontWeight: 'light',
                fontFamily: '普惠体'
              }
            }
          ],
          yAxis: [
            {
              type: 'value',
              name: ['当日Cu浸出率', '当日Co浸出率', 'A级率', 'S1级率'].includes(activeLegend) ? '(%)' : '',
                nameLocation: 'end',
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
              // 动态计算Y轴最小值
              min: function() {
                // 优先使用dataSourceData中的rawChartData，如果不存在或为空则使用默认的mock数据
                const rawChartData = dataSourceData?.rawChartData && dataSourceData.rawChartData.length > 0 ? dataSourceData.rawChartData : dataSourceData?.defaultMockData || [];
                const data = rawChartData.filter((item: any) => item.facilityId === activeTab);
                if (!data || data.length === 0) return 0;
                
                // 根据activeLegend映射到对应的字段名
                const fieldMap: {[key: string]: string} = {
                  '当日Cu浸出率': 'cuExtractionRate',
                  '当日Co浸出率': 'coExtractionRate',
                  'A级率': 'aLevelRate',
                  'S1级率': 's1LevelRate',
                  '阴极铜总入库量': 'totalCathodeCopper',
                  'S1级阴极铜': 's1CathodeCopper'
                };
                
                const fieldName = fieldMap[activeLegend];
                if (!fieldName) return 0;
                
                const filteredData = data.map((item: any) => item[fieldName])
                  .filter((v: any) => v !== undefined && v !== null && typeof v === 'number');
                
                return filteredData.length > 0 ? Math.min(...filteredData) : 0;
              },
              // 动态计算Y轴最大值
              max: function() {
                // 优先使用dataSourceData中的rawChartData，如果不存在或为空则使用默认的mock数据
                const rawChartData = dataSourceData?.rawChartData && dataSourceData.rawChartData.length > 0 ? dataSourceData.rawChartData : dataSourceData?.defaultMockData || [];
                const data = rawChartData.filter((item: any) => item.facilityId === activeTab);
                if (!data || data.length === 0) return 100;
                
                // 根据activeLegend映射到对应的字段名
                const fieldMap: {[key: string]: string} = {
                  '当日Cu浸出率': 'cuExtractionRate',
                  '当日Co浸出率': 'coExtractionRate',
                  'A级率': 'aLevelRate',
                  'S1级率': 's1LevelRate',
                  '阴极铜总入库量': 'totalCathodeCopper',
                  'S1级阴极铜': 's1CathodeCopper'
                };
                
                const fieldName = fieldMap[activeLegend];
                if (!fieldName) return 100;
                
                const filteredData = data.map((item: any) => item[fieldName])
                  .filter((v: any) => v !== undefined && v !== null && typeof v === 'number');
                
                return filteredData.length > 0 ? Math.max(...filteredData) : 100;
              },
              // 不使用自动缩放
              scale: false,
              // 确保有6个分割段，生成7个刻度点
              splitNumber: 6,
              // 确保所有刻度线都显示
              axisTick: {
                show: true,
                interval: 0
              },
              // 确保所有标签都显示
              axisLabel: {
                color: '#47FFF0',
                fontSize: 12,
                fontWeight: 'light',
                fontFamily: '普惠体',
                // 强制显示所有标签
                interval: 0,
                formatter: function(value) {
                  // 获取当前活动的图例
                  const activeLegend = chartInstance.current?.getOption().legend.selected;
                  const activeSeriesName = activeLegend ? Object.keys(activeLegend).find(key => activeLegend[key]) : null;
                  
                  // 检查是否为百分比类型的数据
                  const isPercentage = activeSeriesName && ['当日Cu浸出率', '当日Co浸出率', 'A级率', 'S1级率'].includes(activeSeriesName);
                  
                  // 格式化数值显示，确保精度一致
                  const formattedValue = Number(value).toFixed(1);
                  return isPercentage ? `${formattedValue}%` : formattedValue;
                }
              },
            }
          ],
          series: series
        };

        chartInstance.current?.setOption(option, true);

        // 监听图例点击事件
        chartInstance.current?.off('legendselectchanged');
        chartInstance.current?.on('legendselectchanged', (params: any) => {
          if (params && params.name) {
            setActiveLegend(params.name);
          }
        });
      }

      renderChart();
    }
  }, [activeTab, activeLegend, dataSourceData]);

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
        {/* 冶炼一 */}
        <div 
          className={`${styles.menuItemYl} ${activeTab === 'smelting' && styles.menuItemYlSelected}`}
          onClick={() => handleTabClick('smelting')}
        ></div>
        {/* 铜线一 */}
        <div 
          className={`${styles.menuItemTx1} ${activeTab === 'tx1' && styles.menuItemTx1Selected}`}
          onClick={() => handleTabClick('tx1')}
        ></div>
        {/* 铜线二 */}
        <div 
          className={`${styles.menuItemTx2} ${activeTab === 'tx2' && styles.menuItemTx2Selected}`}
          onClick={() => handleTabClick('tx2')}
        ></div>
      </div>
      
      <div className={styles.chartContainer}>
        <div ref={chartRef} className={styles.chart}></div>
      </div>
    </div>
  );
};

export default Component;
