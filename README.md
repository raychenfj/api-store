## api-store

### 这是什么
* api-store 是为了方便在 react 全家桶项目中实现的组件间共享数据
* 避免反复配置 redux 和 saga
* 不只是 api 数据，任何数据都可以以函数返回的形式存入 redux 中
* 不同的组件，只要通过相同的 key 就能访问相同的数据
* 通过 hook 和引用计数来就进行内存管理，不再被组件引用的数据会被自动释放
 
### 运行
```
cd package
yarn build
```

```
cd example
yarn
yarn dev
```