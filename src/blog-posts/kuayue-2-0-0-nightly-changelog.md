经过将近一年的开发与重置，跨越2.0的Nightly测试版本终于达到了发布条件，面向全体玩家开始公开测试。本次更新涵盖支持更新的MC版本，更新的机械动力版本，以及和更多模组联动。还有新玩法新机制，以及新车，让我们一起了解一番!

## 一. 所需游戏版本与机械动力版本更新

跨越2.0运行的MC游戏版本为1.21.1，所依赖的机械动力版本为6.0+，这意味着玩家朋友们可以在游玩跨越的同时继续体验机械动力6.0+的新内容，还可以添加航空学一并游玩。跨越不再是把存档限制在低版本的累赘，可喜可贺可喜可贺

## 二. 依赖模组更新

经开发组讨论决定，原KasugaLibNext现已改名为Lattice(~~开发组做出这个决定，是出于原则性的考虑~~)，并与跨越同步开发中，跨越2.0将不支持使用原KasugaLib作为前置，请记得及时更新！同时由于添加了许多新功能和对应的UI，跨越2.0现在也需要LDLib2作为其前置，以提供UI方面的支持，不要忘记添加!

## 三. 新功能，新玩法

底层结构大刀阔斧的改进，为新玩法的实现提供了条件和基础，来看看哥几个给大家准备了什么样的狠活

### 1. 全面且真实的铁道信号系统与票务系统

本次更新最重量级的莫过于全新加入的信号系统，开发组忠实还原了现实里中国国铁的铁路信号结构，且为游戏性进行了一定的改动。现在玩家可以在游戏里布设各种铁道信号设备，并把它们都接入系统，亲自进行调度作业，体验从零开始的车站调度生活

<figure>
  <img src="/images/blogs/kuayue-2-0-0-nightly-changelog/railway-signals.png" alt="不同高度的铁路信号机排列在轨道旁" loading="lazy" decoding="async">
  <figcaption>不同高度的铁路信号机</figcaption>
</figure>

同时2.0也将会加入全方位向现实看齐的票务系统及其相关设备，不过该系统还在早期开发阶段，请大家耐心等待。开发完成后，显示无票究竟是有票还是无票，都由你说了算

### 2. 车辆灯光系统

基于开发组自研库Lattice的强大性能，跨越现在已经支持在不依赖别的模组的情况下添加具有功能的各型车灯，且具备实际的照明能力，光效还具备产生阴影和随天光自动改变曝光度的能力，大家的车厢和机车终于可以亮起灯来，也不用再担心使用原版光源造成的光照渲染错误和漏光问题了

<figure>
  <img src="/images/blogs/kuayue-2-0-0-nightly-changelog/light.png" alt="夜间亮起的机车车灯和照向轨道前方的光束" loading="lazy" decoding="async">
  <figcaption>机车车灯的夜间照明效果</figcaption>
</figure>

### 3. 风管和电气连接线

本次更新中，开发组为风管和大小两种电气连接器进行重新建模，以替换现有车辆上的模型，新的电气连接器和风管还具备互动功能——玩家可以把两节车厢的风管接在一起，两个电气连接器之间也可以添加缆线进行连接，且开发组未来打算让它们具备实际的功能，尽请期待!

<figure>
  <img src="/images/blogs/kuayue-2-0-0-nightly-changelog/connected-carriages.jpg" alt="两节车厢之间垂下的黑色连接线" loading="lazy" decoding="async">
  <figcaption>两节车厢之间的风管</figcaption>
</figure>

<figure>
  <img src="/images/blogs/kuayue-2-0-0-nightly-changelog/electrical-connector-models.png" alt="三个带红色外壳的连接器，其中一个接有线缆" loading="lazy" decoding="async">
  <figcaption>blockbench中建模的电气连接器</figcaption>
</figure>

### 4. 科技树系统全面重置

开发组对科技树系统和表现形式进行了重构：现在玩家点击跨越蓝图桌，视角会自动切换到蓝图桌斜上方，UI则出现在桌面上以增强沉浸感；各型车辆按照系别分为了不同的科技树，更有逻辑，也更加方便玩家查找研发，体验感大幅贴近某四字游戏

<figure>
  <img src="/images/blogs/kuayue-2-0-0-nightly-changelog/techtree.png" alt="蓝图桌上显示的研发界面，带车辆模型和材料栏" loading="lazy" decoding="async">
  <figcaption>跨越蓝图桌上的车辆研发界面</figcaption>
</figure>

### 5. 自定义车辆地板高度

长久以来，车辆地板高度的限制造成的客车比例失调一直是开发组和玩家们头疼的问题，但是现在，这个(指固定地板高度)，不需要了。跨越2.0新增了自定义车厢地板高度，玩家可以根据自己的需要自行设定车辆地板离地间隙，在不使用各种奇异搞笑的分块的情况下就更好的还原车辆本身外观

<figure>
  <img src="/images/blogs/kuayue-2-0-0-nightly-changelog/carriage-height.png" alt="车厢地板高度调节界面，含高度偏移滑块和微调按钮" loading="lazy" decoding="async">
  <figcaption>车厢地板高度调节界面</figcaption>
</figure>

### 6. 数据驱动功能与自定义社区车包

跨越2.0的各型车辆是基于Lattice的数据驱动功能添加进游戏的，这意味着实装车辆并不需要对模组代码层面进行修改，同时也让社区自制第三方车包成为可能——玩家朋友们可以自行建模并制作车包，将自己的爱车导入到游戏中

也欢迎大家使用 Lattice 开发自己的 Minecraft 模组！

## 四. 新车辆

### 准轨

本次更新中，开发组已经实装了全新建模的25K系列客车，包括空调发电车，行李车等功能车厢，且未来还会添加内饰组件，以更好的还原这一经典车型的风采。机车方面，当前已经新加入了东方红2型和东方红3型两款液力传动内燃机车。东方红1型和5型，东风11Z型以及和谐电1型也将于不久后加入游戏

<figure>
  <img src="/images/blogs/kuayue-2-0-0-nightly-changelog/dfh2.png" alt="停在轨道上的深绿色东方红2型机车" loading="lazy" decoding="async">
  <figcaption>东方红2型内燃机车</figcaption>
</figure>

<figure>
  <img src="/images/blogs/kuayue-2-0-0-nightly-changelog/dfh3.png" alt="蓝绿色涂装的东方红3型机车模型" loading="lazy" decoding="async">
  <figcaption>东方红3型内燃机车</figcaption>
</figure>

### 米轨

早已准备就绪的东方红21型内燃机车终于于本次更新中加入游戏，这型投产于上世纪70年代的液力传动内燃机车至今仍然活跃在滇越铁路上，可谓一代经典。此外各型常见的米轨客车货车也在此更新中一同加入。铺电子米轨，建赛博滇越

<figure>
  <img src="/images/blogs/kuayue-2-0-0-nightly-changelog/meter.jpg" alt="绿色机车牵引红色货车通过山间的弯道和桥梁" loading="lazy" decoding="async">
  <figcaption>行驶在山间的米轨货列<br>图源：跨越群友 <strong>宵崎奏</strong></figcaption>
</figure>

<figure>
  <img src="/images/blogs/kuayue-2-0-0-nightly-changelog/dfh21.jpg" alt="东方红21型机车牵引蓝色客车通过桥梁" loading="lazy" decoding="async">
  <figcaption>东方红21型内燃机车牵引米轨客列<br>图源：跨越群友 <strong>宵崎奏</strong></figcaption>
</figure>

以上就是本次更新日志的全部内容了，跨越Ver2.0.0的Nightly版本现已[开放下载](/downloads/)，欢迎玩家朋友们下载体验，并积极与开发组互动反馈意见和问题，我们下个DEV见!

注：截图仅代表当前开发状态，不代表最终成品。
