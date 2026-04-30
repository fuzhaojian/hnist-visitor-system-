<<<<<<< HEAD
import React from 'react';
import { Card, Carousel } from 'antd';
=======
import React, { useState, useEffect } from 'react';
import { Card } from 'antd';
>>>>>>> fuzhaojian
import styles from './home.module.scss';
import campus1 from '@/assets/images/OIP-C.we.jpg';
import campus2 from '@/assets/images/OIP-C.web.jpg';
import campus3 from '@/assets/images/OIP-C.jpg';

const HomePage: React.FC = () => {
<<<<<<< HEAD
    return (
        <div>
            <Carousel autoplay className={styles.carousel}>
                <div>
                    <img src={campus1} alt="校园风景1" className={styles.carouselImg} />
                </div>
                <div>
                    <img src={campus2} alt="校园风景2" className={styles.carouselImg} />
                </div>
                <div>
                    <img src={campus3} alt="校园风景3" className={styles.carouselImg} />
                </div>
            </Carousel>
=======
    const [rotation, setRotation] = useState(0);
    const [isAutoRotating, setIsAutoRotating] = useState(true);

    // 自动旋转
    useEffect(() => {
        if (!isAutoRotating) return;

        const interval = setInterval(() => {
            setRotation(prev => prev + 0.5);
        }, 30);

        return () => clearInterval(interval);
    }, [isAutoRotating]);

    const images = [
        { src: campus1, title: '校园风光' },
        { src: campus2, title: '教学楼' },
        { src: campus3, title: '校园一角' },
    ];

    // 计算每张图片的位置
    const getImageStyle = (index: number) => {
        const angle = (rotation + index * 120) % 360;
        const radius = 280;
        const radian = (angle * Math.PI) / 180;

        return {
            transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
        };
    };

    return (
        <div>
            {/* 3D旋转画廊 */}
            <div
                className={styles.galleryContainer}
                onMouseEnter={() => setIsAutoRotating(false)}
                onMouseLeave={() => setIsAutoRotating(true)}
            >
                <div className={styles.gallery3D}>
                    {images.map((img, index) => (
                        <div
                            key={index}
                            className={styles.galleryItem}
                            style={getImageStyle(index)}
                        >
                            <img
                                src={img.src}
                                alt={img.title}
                                className={styles.galleryImg}
                            />
                            <div className={styles.galleryTitle}>{img.title}</div>
                        </div>
                    ))}
                </div>

                {/* 中心装饰 */}
                <div className={styles.galleryCenter}>
                    <div className={styles.centerRing}></div>
                    <div className={styles.centerDot}></div>
                </div>
            </div>
>>>>>>> fuzhaojian

            <Card className={styles.functionCard}>
                <h2 className={styles.functionTitle}>系统功能说明</h2>

                <div className={styles.functionItem}>
                    <h3>1. 数据可视化</h3>
                    <ul>
                        <li>展示系统关键数据的图表分析</li>
                        <li>提供直观的数据趋势和统计信息</li>
                    </ul>
                </div>

                <div className={styles.functionItem}>
                    <h3>2. 账号管理</h3>
                    <ul>
                        <li>账号列表：查看和管理所有用户账号</li>
                        <li>添加账号：创建新的系统用户账号</li>
                        <li>重置密码：为忘记密码的用户重置登录凭证</li>
                    </ul>
                </div>

                <div className={styles.functionItem}>
                    <h3>3. 审批申请</h3>
                    <ul>
                        <li>提交各类审批申请</li>
                        <li>查看申请处理状态</li>
                        <li>审批流程：管理员审核并处理申请</li>
                    </ul>
                </div>

                <div className={styles.functionItem}>
                    <h3>4. 查询统计</h3>
                    <ul>
                        <li>入校记录：查询所有入校登记信息</li>
                        <li>数据报表：生成各类统计报表</li>
                    </ul>
                </div>

                <div className={styles.functionItem}>
                    <h3>5. 系统设置</h3>
                    <ul>
                        <li>基础设置：配置系统基础参数</li>
                        <li>安全设置：管理账号安全和权限</li>
                    </ul>
                </div>
            </Card>
        </div>
    );
};

<<<<<<< HEAD
export default HomePage;
=======
export default HomePage;
>>>>>>> fuzhaojian
