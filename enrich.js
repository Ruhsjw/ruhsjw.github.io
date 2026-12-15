const gh='https://github.com/Ruhsjw/';
const codeBase=gh+'Autonomous-Mecanum-Wheel-Robot/blob/main/PIO_code/src/';
const stackLayers=[
 {label:['01 · 交互界面','01 · Web interface'],title:['浏览器就是机器人控制台','A browser-based robot console'],text:['HTML / CSS / JavaScript 提供方向控制、相对与全局航向切换、任务按钮、参数输入与 E-STOP。Pointer 事件处理鼠标和触摸操作；通过 XMLHttpRequest 发送命令，并每 100 ms 请求一次定位参数。','HTML, CSS, and JavaScript provide directional controls, relative/global heading modes, task buttons, parameter inputs, and an E-STOP. Pointer events handle mouse and touch input; XMLHttpRequest sends commands and polls localization parameters every 100 ms.'],tags:['HTML','CSS','JavaScript','Pointer Events'],file:'html.h',evidence:['查看前端实现','View frontend code']},
 {label:['02 · 指令与状态接口','02 · Command & telemetry'],title:['把交互连接到设备端服务','Connecting interactions to device services'],text:['ESP32 SoftAP 提供无线接入，设备端 HTTP 服务加载控制页面；/joy 解析运动命令，/setvals 接收目标值，/params 返回 VIVE 坐标与当前目标，/estop 执行停止处理。前端请求与固件处理函数形成明确的接口链路。','An ESP32 SoftAP provides wireless access and an onboard HTTP server serves the console. /joy parses motion commands, /setvals receives target values, /params returns VIVE coordinates and the current target, and /estop invokes stop handling. Frontend requests map directly to firmware handlers.'],tags:['HTTP','Wi-Fi SoftAP','C++','Telemetry'],file:'main.cpp',evidence:['查看接口与任务逻辑','View handlers & task logic']},
 {label:['03 · 状态估计与自主行为','03 · Localization & autonomy'],title:['从定位信号到任务执行','From localization to autonomous behavior'],text:['读取双 VIVE 传感器，结合航向估计、全局到局部坐标变换、位置 PID、目标点队列与状态机，支持路径跟踪、沿墙运动和竞赛任务。控制逻辑与网页指令共享同一套运动执行入口。','Dual VIVE sensors feed heading estimation, global-to-local transforms, position PID, waypoint queues, and state machines for path tracking, wall following, and competition tasks. Autonomous logic and web commands share the motion execution path.'],tags:['VIVE','State Machine','Coordinate Transforms','PID'],file:'main.cpp',evidence:['查看自主行为实现','View autonomy implementation']},
 {label:['04 · 固件与执行器','04 · Firmware & actuators'],title:['把控制量落实到真实运动','Turning commands into physical motion'],text:['C++ 电机类处理编码器中断、速度反馈、PID、输出限幅、死区补偿与 PWM。结合麦克纳姆轮运动学与仓库中的 CAD / STEP / STL 结构文件，形成从软件接口到机械平台的系统集成。','C++ motor modules handle encoder interrupts, velocity feedback, PID, saturation, dead-zone compensation, and PWM. Mecanum kinematics and the repository’s CAD / STEP / STL files connect the software interface to the mechanical platform.'],tags:['C++','Encoders','PWM','CAD'],file:'motor.cpp',evidence:['查看电机控制模块','View motor-control code']}
];

projects[0].bullets[1]=['同一单片段 PPO 流程训练了 9 个物体案例；GitHub 清单确认其中 8 个成功，smallbox 不计入成功案例。机器人使用橡胶手 URDF，配合动态物体位姿跟踪。','Trained nine object clips with the same single-clip PPO recipe. The GitHub manifest confirms eight successes and excludes smallbox from successful cases. The robot uses a rubber-hand URDF and dynamic object-pose tracking.'];
projects[0].bullets.push(['将输入动作转换为 50 Hz WBT 数据，自动准备物体网格与 URDF；双机器人版本统一世界坐标系、地面高度、尺度、时间基准和物体轨迹。','Converted motion into 50 Hz WBT archives and prepared object meshes and URDF assets. The dual-robot workflow aligns world frame, floor height, scale, time base, and object trajectory.'],['双机版本共用 actor 权重但保留独立观测与样本；针对 box、bucket、chair 接触几何分别配置奖励与终止条件。仓库提供工作流和接口，检查点、原始数据和日志保留在本地。','The dual-robot controller shares actor weights while retaining per-agent observations and samples. Box, bucket, and chair use geometry-specific reward and termination settings. Repositories provide workflows and interfaces; checkpoints, raw data, and logs remain local.']);
projects[0].pipeline=['Motion data','Retargeting','50 Hz assets','PPO training','GUI evaluation'];
projects[0].note=['原创贡献为数据到控制的流程、共享策略组织与任务适配；OMOMO、InterMimic、CORE4D、Holosoma 与 Isaac Lab 为上游数据或工具。','Original contributions cover the motion-to-control pipeline, shared-policy formulation, and task adaptations. OMOMO, InterMimic, CORE4D, Holosoma, and Isaac Lab are upstream data or tools.'];
projects[0].links.push(['Success manifest',gh+'omomo-single-g1-wbt/blob/main/wbt/nine_objects.json'],['Class adaptations',gh+'omomo-dual-g1-carry/blob/main/core4d/dual_carry_classes.json']);
projects[1].pipeline=['Sensors / YOLO11','Localization','Mapping & planning','Locomotion','Task interaction'];
projects[1].images=[{src:'media/g1-annotation.jpg',caption:['YOLO11 数据集标注 · 来自 LinkedIn','YOLO11 dataset annotation · LinkedIn']}];
projects[1].videos=[{id:'1sySKCuBvn8eq1L9n_tLDQ4pIZdZSrKQU',poster:'media/g1-navigation.webp',title:['自主导航与避障','Autonomous navigation & obstacle avoidance']},{id:'1TVSJOk9SF7Kgikpu5_IDytQTSMH2a9-j',poster:'media/g1-locomotion.webp',title:['强化学习步态与遥控','RL locomotion & joystick control']}];
projects[1].links=[['Ball-kicking video · OneDrive','https://onedrive.live.com/?qt=allmyphotos&photosData=%2fshare%2fA75FD2D8928E83C3!s0e4b561af8324bf3a1ce154d22e79075%3fithint%3dvideo%26e%3dKKmGqi%26migratedtospo%3dtrue&cid=A75FD2D8928E83C3&id=A75FD2D8928E83C3!s0e4b561af8324bf3a1ce154d22e79075&redeem=aHR0cHM6Ly8xZHJ2Lm1zL3YvYy9hNzVmZDJkODkyOGU4M2MzL0lRQWFWa3NPTXZqelM2SE9GVTBpNTVCMUFTa2JRR2Rod3U3NjR5MG5aQlB6SG5rP2U9S0ttR3Fp']];
projects[2].pipeline=['Simulation setup','OpenVLA inference','Task execution','Metrics & failure analysis'];
projects[3].pipeline=['Image-text data','Instruction formatting','Supervised fine-tuning','Inference & evaluation'];
projects[4].links=[['GitHub',gh+'applied-ml-materials-biomedicine'],['TCGA report',gh+'applied-ml-materials-biomedicine/blob/main/reports/Cancer_Type_Classification_TCGA_Report.pdf'],['Microstructure report',gh+'applied-ml-materials-biomedicine/blob/main/reports/Ti64_Microstructure_Classification_Report.pdf'],['Band-gap report',gh+'applied-ml-materials-biomedicine/blob/main/reports/Materials_Bandgap_MLP_Regression_Report.pdf']];
projects[4].pipeline=['Preprocessing','Feature engineering','Model comparison','Metrics & reports'];
projects[5].bullets.push(['使用双目特征与 IMU 构建误差状态卡尔曼滤波（ESKF），将带噪声的位姿、速度与偏置估计直接送入 SE(3) 控制回路。','Fused stereo features and IMU measurements in an error-state Kalman filter (ESKF), feeding noisy pose, velocity, and bias estimates directly into SE(3) control.'],['完整地图版本在 6 个基准环境均完成无碰撞飞行，课程评分 97/100；局部重规划版本通过 5/6 个地图，评分 25/30。对 switchback 失败分析了局部目标落入障碍物和残余速度导致的重规划振荡。','The full-map stack completed collision-free flights in all six benchmark environments (course score: 97/100). Local replanning passed 5/6 maps (25/30); switchback analysis identified infeasible cropped goals and replanning oscillations driven by residual velocity.']);
projects[5].pipeline=['Stereo + IMU','ESKF / VIO','A* & trajectory','SE(3) control','Simulation diagnostics'];
projects[5].images=[{src:'media/vio-flight.png',caption:['三维飞行轨迹 · GitHub 项目结果','3D flight trajectory · GitHub results']},{src:'media/vio-planning.png',caption:['从 A* 路径到平滑轨迹','From A* paths to smooth trajectories']},{src:'media/vio-estimation.png',caption:['ESKF 协方差与偏置诊断','ESKF covariance & bias diagnostics']}];
projects[5].links=[['GitHub',gh+'vio-quadcopter-autonomy'],['VIO implementation',gh+'vio-quadcopter-autonomy/blob/main/core_autonomy/code/vio.py'],['SE(3) controller',gh+'vio-quadcopter-autonomy/blob/main/core_autonomy/code/se3_control.py'],['Local replanning',gh+'vio-quadcopter-autonomy/blob/main/local_replanning/code/world_traj.py']];
projects[6].links=[['GitHub',gh+'machine-perception-3d-vision'],['Stereo reconstruction',gh+'machine-perception-3d-vision/blob/main/projects/two_view_stereo/two_view_stereo.py'],['Neural rendering',gh+'machine-perception-3d-vision/blob/main/projects/neural_rendering/part2_code.py']];
projects[6].pipeline=['Calibrated views','Stereo / ray sampling','Depth / radiance field','Point cloud / rendering'];
projects[7].title=['全栈麦克纳姆轮机器人与 Web 控制台','Full-Stack Mecanum Robot & Web Console'];
projects[7].award=['MEAM 510 竞赛亚军','MEAM 510 Competition · 2nd Place'];
projects[7].desc=['在 ESP32-S3 实车上集成 VIVE 定位、自主路径跟踪和轮速闭环控制。小车平均约 34 秒完成一圈，可通过网页遥控和监测。','Built an ESP32-S3 robot with VIVE localization, autonomous path following and closed-loop wheel control. The robot averaged about 34 seconds per lap, with a web console for live monitoring and teleoperation.'];
projects[7].tags=['HTML / CSS / JS','HTTP','C++','ESP32-S3','PID'];
projects[7].pipeline=['Web console','HTTP handlers','VIVE + autonomy','PID + PWM','Physical robot'];
projects[7].bullets=[
 ['将车体平移、旋转指令通过麦克纳姆轮运动学分配到四轮。实车结合编码器反馈和 PID 调节轮速，负载变化时跟踪误差低于 5 厘米。','Mapped translation and rotation commands to four wheel speeds using mecanum kinematics. Encoder feedback and PID control kept tracking error below 5 cm under changing loads.'],
 ['融合 VIVE 定位和飞行时间测距，用分层状态机组织路径跟踪、沿墙行驶与任务切换，切换延迟低于 50 毫秒。','Combined VIVE localization and time-of-flight ranging with a hierarchical state machine for path following, wall following and autonomous task transitions under 50 ms.']
];
projects[7].bullets.push(['编写浏览器交互页面，处理方向输入、坐标模式、任务控制、参数提交与 E-STOP；使用 /params 每 100 ms 轮询定位状态。','Built browser interactions for directional input, coordinate modes, task controls, parameter submission, and E-STOP; polled /params every 100 ms for localization state.'],['在设备端把 /joy、/setvals、/params、/estop 接口连接到运动命令、目标点队列与停止处理，通过 ESP32 SoftAP 实现无线控制。','Connected /joy, /setvals, /params, and /estop handlers to motion commands, waypoint targets, and stop handling over ESP32 SoftAP.'],['C++ 电机模块实现编码器反馈、PID、输出限幅、死区补偿与 PWM；结合仓库中的 CAD / STEP / STL 模型完成硬件集成。','C++ motor modules implement encoder feedback, PID, output limits, dead-zone compensation, and PWM, supported by CAD / STEP / STL mechanical assets.']);
projects[7].images=[{src:'media/mecanum-robot.jpg',caption:['麦克纳姆轮机器人实物 · LinkedIn','Physical mecanum-wheel robot · LinkedIn']}];
projects[7].videos=[{id:'1RsLD61xOrgortTaw3dWSlXDEm8GfMi7w',poster:'media/mecanum-competition.webp',title:['最终比赛演示','Final competition demonstration']}];
projects[7].links=[['GitHub',gh+'Autonomous-Mecanum-Wheel-Robot'],['Web frontend',codeBase+'html.h'],['Device API & autonomy',codeBase+'main.cpp'],['Motor control',codeBase+'motor.cpp'],['CAD assets',gh+'Autonomous-Mecanum-Wheel-Robot/tree/main/models']];
projects[7].note=['系统基于 MEAM 510 课程平台，仓库保留 Mark Yim 提供的 HTML510Server / VIVE 支持代码与版权说明。这里展示的是从交互到执行器的项目实现与集成。','Built on the MEAM 510 course platform. The repository retains Mark Yim’s HTML510Server / VIVE support code and copyright notices. This case study highlights the project’s implementation and integration from interface to actuators.'];
projects[8].pipeline=['RGB-D + YOLOv5','3D pose + calibration','ROS grasp execution','Gazebo validation','KUKA hardware validation'];
projects[8].images=[{src:'media/arm-hardware.jpg',caption:['KUKA 实机部署 · LinkedIn','KUKA hardware deployment · LinkedIn']},{src:'media/arm-architecture.jpg',caption:['视觉抓取系统架构','Vision-guided manipulation architecture']},{src:'media/arm-detection.jpg',caption:['YOLOv5 目标检测结果','YOLOv5 object-detection results']},{src:'media/arm-simulation.jpg',caption:['Gazebo 仿真环境','Gazebo simulation environment']}];
projects[10].tags=['UG NX','3D Printing','STM32F427','C','CAN','PID'];
projects[10].desc=['从绘图设计、3D 打印制作，到运动学、嵌入式控制与抓取测试。','From CAD design and 3D printing to kinematics, embedded control, and grasp testing.'];
projects[10].bullets[0]=['使用 UG NX 绘制四指机械手的结构设计，并通过 3D 打印将设计制作成机械手结构件，把图纸转化为实物。','Designed the four-finger hand structure in UG NX and fabricated its structural components with 3D printing, turning the CAD design into physical hardware.'];
projects[10].bullets.splice(1,0,['推导正逆运动学，分析手指运动、工作空间和抓取构型。','Derived forward and inverse kinematics to analyze finger motion, workspace, and grasp configurations.']);
projects[10].bullets.push(['固件面向 STM32F427、DJI M2006 电机与 C610 驱动器，CAN 总线传输电机反馈与电流命令；位置环输出作为速度环设定值，支持 STM32CubeMonitor 状态观察与调参。','Firmware targets STM32F427, DJI M2006 motors, and C610 drivers. CAN carries motor feedback and current commands; the angle-loop output drives the speed-loop setpoint, with STM32CubeMonitor for observation and tuning.']);
projects[10].pipeline=['CAD design','3D printing','Kinematics','Embedded control','Grasp testing'];
projects[10].links=[['GitHub',gh+'four-finger-form-closure-gripper'],['Cascaded PID',gh+'four-finger-form-closure-gripper/blob/main/BSP/Src/bsp_pid.c'],['CAN interface',gh+'four-finger-form-closure-gripper/blob/main/BSP/Src/bsp_can.c']];

projects[0].paperFigures={"results": [{"src": "media/paper-fig1-dual-box.webp", "caption": ["图 1 · 双机协作搬箱：共享 29 自由度策略完成接近、抬起、搬运、放下和释放。", "Fig. 1 · Two G1s carry a box with a shared 29-DoF policy: approach, pick-up, carry, lowering, and release."], "wide": true}, {"src": "media/paper-fig3-dual-bucket.webp", "caption": ["图 3 · 双机搬桶：沿桶沿抓持，使用示范引导的手—物体接近奖励维持交互。", "Fig. 3 · Bucket carrying: rim contact is supported by a demonstration-gated hand–object proximity reward."], "wide": false}, {"src": "media/paper-fig7-dual-chair.webp", "caption": ["图 7 · 双机搬椅：最终策略完成抬起、搬运和放下，避免椅子落在机器人脚上。", "Fig. 7 · Chair carrying: the final policy lifts, carries, and sets down the chair clear of both robots’ feet."], "wide": false}, {"src": "media/paper-fig2-single-objects.webp", "caption": ["图 2 · 单机操作 8 类物体。上排：大箱子、垃圾桶、行李箱、三脚架；下排：白色椅子、木椅、落地灯、小桌。", "Fig. 2 · Eight single-humanoid object rollouts. Top: large box, trash can, suitcase, tripod. Bottom: white chair, wooden chair, floor lamp, small table."], "wide": true}], "analysis": [{"src": "media/paper-fig4-reference-trajectories.webp", "caption": ["图 4 · 双人参考轨迹与接触距离：统一 50 Hz 时间基准，并根据物体几何设置接触门限。", "Fig. 4 · Synchronized 50 Hz references and wrist–object distances, with contact gates adapted to object geometry."], "wide": true}, {"src": "media/paper-fig5-training-curves.webp", "caption": ["图 5 · 三类协作策略的训练曲线：平均回合长度与两台机器人的躯干位置误差，标出奖励和终止条件的训练阶段。", "Fig. 5 · Collaborative training curves: mean episode length and torso error for both robots, with reward and termination stages marked."], "wide": true}, {"src": "media/paper-fig6-tracking-errors.webp", "caption": ["图 6 · 训练期最终跟踪误差：对比单机策略与双机共享策略的躯干及相对身体位置误差。", "Fig. 6 · Final training-time tracking errors: torso and relative-body position errors for single- and dual-humanoid policies."], "wide": true}]};


// G1 autonomy project: curated release and implementation scope.
projects[1].title=['G1 人形机器人自主系统与语音交互','G1 Humanoid Autonomy & Speech Interaction'];
projects[1].desc=['以足球任务串联双相机感知、场地定位、行为决策和学习式行走，并探索导航与语音交互扩展。','Connecting RGB-D perception, field localization, task behavior and learned locomotion through a simulated soccer task, with navigation and speech extensions.'];
projects[1].tags=['ROS / Gazebo','PPO','RGB-D / YOLO11','Localization','Speech AI'];
projects[1].pipeline=['RGB-D / YOLO11','Field localization','Approach & align','MoveCmd','Learned walking'];
projects[1].bullets=[
['完成 G1 行走策略训练、部署与系统集成实践：47 维策略观测、12 维关节位置偏移及 PD 执行，使用 Isaac Gym、MuJoCo 和 ROS / Gazebo 工作流。','Worked through G1 locomotion training, deployment and system integration: 47 policy observations, 12 joint-position offsets and PD execution across Isaac Gym, MuJoCo and ROS / Gazebo.'],
['用 YOLO11 检测球、门柱和 L/T/X 标记；通过深度反投影、相机外参与地标关联，以平面最小二乘估计机器人位姿。','Used YOLO11 for ball, goalpost and L/T/X detection; combined depth back-projection, camera extrinsics and landmark association with planar least-squares pose estimation.'],
['用七状态行为机组织搜索、接近、对齐与步行推球；沿球门方向在球后方 0.6 m 选取接近点，并通过 MoveCmd 接入学习式行走。','Organized search, approach, alignment and walking-contact ball pushing with a seven-state behavior; selected an approach point 0.6 m behind the ball and connected MoveCmd to learned walking.'],
['完成 FAST-LIO 建图、NDT 初始化、FastGICP 定位与 A* / 局部避障实践，并探索 TARE / FAR 的传感器和运动接口适配。','Worked through FAST-LIO mapping, NDT initialization, FastGICP localization, A* and local avoidance, with TARE / FAR sensor and motion-interface adaptations.'],
['整理 ASR → LLM → TTS 语音交互原型，包含播放时麦克风暂停与导航意图文本生成；当前参考代码不包含向 ROS 发送导航目标的执行桥接。','Organized an ASR → LLM → TTS prototype with microphone gating during playback and navigation-intent text generation; the reference code does not include a ROS goal-execution bridge.']
];
projects[1].links.unshift(['GitHub · Source & architecture','https://github.com/Ruhsjw/g1-humanoid-autonomy'],['Setup & evaluation','https://github.com/Ruhsjw/g1-humanoid-autonomy/blob/main/docs/SETUP.md']);
projects[1].note=['课程实践与系统集成项目。公开仓库包含精选源代码、接口与复现指南；不打包模型权重或完整仿真依赖。可选融合使用 Gazebo 运动增量，参考足球行为保存首次球与球门估计。','Course-based implementation and system integration. The public repository contains curated source, interface contracts and setup guidance; weights and the full simulator are excluded. Optional fusion uses Gazebo motion increments, and the reference soccer behavior caches initial ball and goal estimates.'];

const pandaRepo = gh + 'panda-pick-and-place';
const pandaProject = {
  cat: 'robotics', date: '2026.12',
  award: ['MEAM 5200 决赛亚军', 'MEAM 5200 Final Round · 2nd Place'],
  title: ['Franka Panda 视觉抓取与堆叠', 'Franka Panda Pick and Place'],
  desc: [
    '将同一套 ROS 抓取程序从 Gazebo 迁移到真实机械臂。仿真中叠起四块积木，决赛中，实机叠起的三块积木获得计分。',
    'Ran the same ROS pick-and-place program in Gazebo and on a physical Panda. The simulation stacked four blocks. In the final, our team scored a three-cube tower.'
  ],
  tags: ['Sim-to-Real', 'Python', 'ROS', 'Gazebo', 'Franka Panda', 'Inverse kinematics'],
  pipeline: ['Wrist camera', 'Base frame', 'IK feasibility', 'Grasp', 'Stack'],
  bullets: [
    ['将腕部相机检测到的积木位姿转换到机械臂基座坐标系，结合逆运动学筛选可达的接近位姿与垂直抓取位姿。',
     'Transformed block poses from the wrist camera into the robot base frame. Used inverse kinematics to check both the approach and the vertical grasp before moving.'],
    ['对比四台实验机械臂的相机读数，发现其中一台相机报告的距离仅为实际值的约 42%。利用已知台面高度检查尺度，在扫描高度旋转手腕估计横向偏差。',
     'Compared camera readings across four lab arms. One camera reported distances at about 42% of their true value. Used the known pad height to check scale and a wrist rotation at scan height to estimate lateral error.'],
    ['从实机抓偏的照片和夹爪开度定位误差。以台面几何和积木层数确定抓取高度，将抓取点沿基座 X 轴向外修正 15 毫米，并在修正后重新检查可达性。',
     'Used gripper readings and off-center grasps to diagnose missed picks. Set grasp height from pad geometry and block level, shifted the grasp 15 mm along the base X axis, and checked reachability again.'],
    ['记录上一次实际释放高度，下一块放置目标提高 50 毫米。松爪后先垂直抬起再横移，避免碰到已经堆好的积木。',
     'Tracked the last release height and added 50 mm for each new layer. Lifted the gripper vertically before moving sideways to clear the tower.']
  ],
  thumb: 'media/panda-arena.jpg',
  videos: [
    {id:'1w2wYG5L0N_Ua8f7yjPX1aKoxAiHtPvYC', poster:'media/panda-sim.jpg', title:['Gazebo 仿真 · 四块积木','Gazebo simulation · Four blocks']},
    {id:'1UibVeBGtvD0XNMO7v-veZOd_V9g9JncW', poster:'media/panda-final.jpg', title:['实机决赛 · 三层计分塔','Competition final · Three scored cubes']}
  ],
  images: [
    {src:'media/panda-static-pad.jpg',caption:['静态区的积木分布与层高','Static blocks at two different heights']},
    {src:'media/panda-grasp.jpg',caption:['夹爪偏向靠近基座的一侧，实机抓取点需向外修正','Off-center grasp on the near face of a cube before the 15 mm adjustment']}
  ],
  links: [['GitHub',pandaRepo],['Competition code',pandaRepo+'/blob/main/final.py'],['Sim-to-real notes',pandaRepo+'/blob/main/docs/sim-to-real.md'],['Hardware logs',pandaRepo+'/tree/main/logs'],['Videos on GitHub',pandaRepo+'/tree/main/videos']],
  note: ['课程环境提供正逆运动学求解器及机械臂控制接口。项目仓库记录了比赛策略、实机调试过程与测试日志。',
         'The course supplied the kinematics solvers and arm interface. The repository contains the competition routine, hardware logs and changes made during transfer.']
};
projects.push(pandaProject);

// Keep existing numeric project URLs stable when changing the display order.
const featuredProjects = [pandaProject, projects[7]];
const projectOrder = [...featuredProjects, ...projects.filter(p => !featuredProjects.includes(p))];
