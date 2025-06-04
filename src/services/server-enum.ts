/*
// com.houkunlin.cloud.autoconfigure.event.data.UserChangeTypeEnum
* 用户操作类型
*
* @author HouKunLin
*/
export enum UserChangeTypeEnum {
  /*
   * 增加
   */
  ADD = 'ADD',
  /*
   * 修改
   */
  UPDATE = 'UPDATE',
  /*
   * 删除
   */
  DELETE = 'DELETE',
}

/*
// com.houkunlin.cloud.micro.constants.FlowError
* 流程错误
*
* @author HouKunLin
*/
export enum FlowError {
  /*
   * 不存在模型
   */
  FLOW0000 = 'FLOW0000',
  /*
   *不存在模型
   */
  FLOW0001 = 'FLOW0001',
  /*
   *该模型无内容
   */
  FLOW0002 = 'FLOW0002',
  /*
   *删除失败，可能已经存在流程实例和等待执行的流程任务
   */
  FLOW0003 = 'FLOW0003',
  /*
   *不存在流程定义
   */
  FLOW0004 = 'FLOW0004',
  /*
   *流程不存在BPMN内容
   */
  FLOW0005 = 'FLOW0005',
  /*
   *不存在流程部署
   */
  FLOW0006 = 'FLOW0006',
  /*
   *流程部署无流程定义
   */
  FLOW0007 = 'FLOW0007',
  /*
   *不存在流程实例
   */
  FLOW0008 = 'FLOW0008',
  /*
   *流程定义已被挂起，无法启动流程
   */
  FLOW0009 = 'FLOW0009',
  /*
   *不存在此任务
   */
  FLOW0010 = 'FLOW0010',
  /*
   *任务已被挂起，无法处理任务
   */
  FLOW0011 = 'FLOW0011',
  /*
   *任务已分配，无法再分配
   */
  FLOW0012 = 'FLOW0012',
  /*
   *任务未分配，无法处理任务
   */
  FLOW0013 = 'FLOW0013',
  /*
   *请传入用户ID
   */
  FLOW0014 = 'FLOW0014',
  /*
   *任务已经被委派出去，无法再次委派
   */
  FLOW0015 = 'FLOW0015',
  /*
   *请选择移动后的节点
   */
  FLOW0016 = 'FLOW0016',
  /*
   *当前有多个正在处理的节点，只能移动到1个节点
   */
  FLOW0017 = 'FLOW0017',
  /*
   *当前流程无正在执行任务，无法执行此操作
   */
  FLOW0018 = 'FLOW0018',
  /*
   *任务已直接指派处理人，不允许取消认领
   */
  FLOW0019 = 'FLOW0019',
  /*
   *找不到流程结束节点，请使用流程跳转功能
   */
  FLOW0020 = 'FLOW0020',
  /*
   *流程已被挂起，无法处理流程
   */
  FLOW0021 = 'FLOW0021',
  /*
   *请输入新的流程名称
   */
  FLOW0022 = 'FLOW0022',
  /*
   *流程已经结束，无法再次编辑流程数据
   */
  FLOW0023 = 'FLOW0023',
  /*
   *任务已经结束，无法再次编辑任务数据
   */
  FLOW0024 = 'FLOW0024',
  /*
   *任务已经结束，无法再进行此操作
   */
  FLOW0025 = 'FLOW0025',
  /*
   *任务已被认领，无法再认领
   */
  FLOW0026 = 'FLOW0026',
  /*
   *不能删除正在运行中的任务
   */
  FLOW0027 = 'FLOW0027',
  /*
   *不是我所有的任务，不允许执行此操作
   */
  FLOW0030 = 'FLOW0030',
  /*
   *不是我认领的任务，不允许执行此操作
   */
  FLOW0031 = 'FLOW0031',
  /*
   *不是我处理的任务，不允许执行此操作
   */
  FLOW0032 = 'FLOW0032',
  /*
   *不是我发起的流程，不允许执行此操作
   */
  FLOW0033 = 'FLOW0033',
  /*
   *该任务不是认领的任务，不允许执行此操作
   */
  FLOW0034 = 'FLOW0034',
}

/*
// com.houkunlin.cloud.micro.constants.ErrorCode
* 错误代码
*
* @author HouKunLin
*/
export enum ErrorCode {
  /*
   * 操作成功
   */
  OK = 'OK',
  /*
   * 重复请求 com.houkunlin.cloud.micro.base.request.LimitDuplicateRequest
   */
  TPL = 'TPL',
  /*
   *无法解析数据权限，请联系系统管理员
   */
  A0500 = 'A0500',
  /*
   *这个键名（KeyName）已经被使用
   */
  A202 = 'A202',
  /*
   * 身份验证异常，访问此资源需要完全身份验证
   */
  AUTH01 = 'AUTH01',
  /*
   * 身份验证异常：未知的异常消息
   */
  AUTH09 = 'AUTH09',
  /*
   * 登录账号或登录密码错误
   */
  AUTH11 = 'AUTH11',
  /*
   * 未知的登录失败信息
   */
  AUTH19 = 'AUTH19',
  /*
   * 权限不足，拒绝处理
   */
  AUTH91 = 'AUTH91',
  /*
   *资源键不能为空
   */
  A00404 = 'A00404',
  /*
   *不存在此数据
   */
  A004041 = 'A004041',
  /*
   *已经存在相同的语言包代码，请勿重复添加或修改
   */
  A00405 = 'A00405',
  /*
   *已存在相同的数据，无法重复添加
   */
  A004051 = 'A004051',
  /*
   *菜单的组件路径不能为空
   */
  A00407 = 'A00407',
  /*
   *数据更新失败，请重试或检查数据最新内容，核实后再次提交。
   */
  A00408 = 'A00408',
  /*
   *不存在此数据
   */
  A00409 = 'A404',
  /*
   *此二进制数据需要传入授权登录Token
   */
  A00410 = 'A401',
  /*
   *未设置二进制数据
   */
  A00411 = 'A204',
  /*
   *找不到二进制数据
   */
  A00412 = 'A206',
  /*
   *获取文件数据响应错误
   */
  A00413 = 'A206',
  /*
   *获取文件数据内容错误
   */
  A00414 = 'A206',
  /*
   *验证码错误
   */
  A00415 = 'A00415',
  /*
   *请输入验证码
   */
  A004151 = 'A004151',
  /*
   *手机号或者电子邮箱地址格式不正确
   */
  A004152 = 'A004152',
  /*
   *无法缓存验证码
   */
  A00416 = 'A00416',
  /*
   *发送%s验证码失败
   */
  A004161 = 'A004161',
  /*
   *发送电子邮件失败
   */
  A00417 = 'A00417',
  /*
   *发送短信失败
   */
  A00418 = 'A00418',
  /*
   *缺少字段名称
   */
  A00419 = 'A00419',
  /*
   *值数据解析错误
   */
  A00420 = 'A00420',
  /*
   *缺少值列表信息
   */
  A00421 = 'A00421',
  /*
   *已存在相同的字典类型代码信息，请勿重复添加或修改
   */
  A00422 = 'A00422',
  /*
   *当前字典下已经存在相同的字典值信息，请勿重复添加或修改
   */
  A00423 = 'A00423',
  /*
   *此模板未设置正确，请联系管理员设置模板渲染类型
   */
  A00424 = 'A00424',
  /*
   *未找到此模板的可渲染结果类型
   */
  A00425 = 'A00425',
  /*
   *此模板不支持渲染成 %s
   */
  A004251 = 'A004251',
  /*
   *渲染模板文件失败
   */
  A00426 = 'A00426',
  /*
   *无法获取到模板文件，请联系系统管理员
   */
  A004261 = 'A004261',
  /*
   *解析第三方接口配置错误，请联系管理员核查模板配置
   */
  A00427 = 'A00427',
  /*
   *请求第三方接口获取模板数据错误，请联系管理员核查模板配置
   */
  A00428 = 'A00428',
  /*
   *找不到文件
   */
  A00429 = 'A00429',
  /*
   *请设置主键字段
   */
  A00430 = 'A00430',
  /*
   *预览SQL 不能为空
   */
  A00431 = 'A00431',
  /*
   *预览字段列表 不能为空
   */
  A00432 = 'A00432',
  /*
   *模板变量列表 不能为空
   */
  A00433 = 'A00433',
  /*
   *第三方接口配置 不能为空
   */
  A00434 = 'A00434',
  /*
   *请上传模板文件
   */
  A00435 = 'A00435',
  /*
   *%s 文件模板请上传 .%s 后缀格式文件
   */
  A00436 = 'A00436',
  /*
   *未知的渲染类型
   */
  A00437 = 'A00437',
  /*
   *%s 文件模板不支持渲染成 %s
   */
  A00438 = 'A00438',
  /*
   *保存帐号列表失败，传入了一个空的帐号列表
   */
  A00439 = 'A00439',
  /*
   *系统已经存在以下帐号信息（用户名和电子邮箱不区分大小写）
   */
  A00440 = 'A00440',
  /*
   *当前账号无登录密码信息，请设置一个账号登录密码
   */
  A00441 = 'A00441',
  /*
   *保存帐号列表失败，传入了一个空的帐号列表，请设置一个用户名、手机号、电子邮箱
   */
  A00442 = 'A00442',
  /*
   *预览SQL失败
   */
  A00443 = 'A00443',
  /*
   *此模板未设置正确，请联系管理员设置模板数据来源
   */
  A00444 = 'A00444',
  /*
   *找不到模板信息
   */
  A00445 = 'A00445',
  /*
   *此模板可能未设置正确，请联系管理员设置模板数据来源，Get请求只能允许 %s 数据来源
   */
  A00446 = 'A00446',
  /*
   *此模板可能未设置正确，请联系管理员设置模板数据来源，POST请求只能允许 %s 数据来源
   */
  A00447 = 'A00447',
  /*
   *解密数据失败，请确认传输数据是否正确
   */
  A00448 = 'A00448',
  /*
   *密码解密失败
   */
  A00449 = 'A00449',
  /*
   *从文件系统获取文件失败
   */
  A00451 = 'A00451',
  /*
   *访问文件 %s 失败，找不到文件或文件已丢失
   */
  A004511 = 'A004511',
  /*
   *上传参数未设置或设置错误，请联系管理员设置上传参数
   */
  A00452 = 'A00452',
  /*
   *未找到文件操作对象，请检查 %s 文件服务配置
   */
  A004521 = 'A004521',
  /*
   *没有附件
   */
  A00453 = 'A00453',
  /*
   *找不到附件文件
   */
  A00454 = 'A00454',
  /*
   *打包附件失败，请联系系统管理员
   */
  A00455 = 'A00455',
  /*
   *文件上传失败
   */
  A00456 = 'A00456',
  /*
   *超过文件上传大小限制，不得上传超过 1G 的文件
   */
  A004561 = 'A004561',
  /*
   *文件上传失败，无法保存文件上传日志
   */
  A004562 = 'A004562',
  /*
   *文件上传失败，无法读取文件
   */
  A004563 = 'A004563',
  /*
   *文件上传失败，无法读取文件类型
   */
  A004564 = 'A004564',
  /*
   *无法初始化文件服务操作对象(%s)
   */
  A004565 = 'A004565',
  /*
   *不允许修改系统权限代码
   */
  A00457 = 'A00457',
  /*
   *互斥角色不能和先决角色一致
   */
  A00458 = 'A00458',
  /*
   *互斥角色不能是本身或上级角色之一
   */
  A00459 = 'A00459',
  /*
   *先决角色不能是本身或上级角色之一
   */
  A00460 = 'A00460',
  /*
   *%s 角色分配用户数已达上限，无法继续分配
   */
  A00461 = 'A00461',
  /*
   *获取序列号失败
   */
  A00462 = 'A00462',
  /*
   *%s检查规则错误，请联系管理员重新设置
   */
  A00463 = 'A00463',
  /*
   *%s
   */
  A004631 = 'A004631',
  /*
   *父节点不能是自己
   */
  A00464 = 'A00464',
  /*
   *不能移动到自己的子孙节点
   */
  A00465 = 'A00465',
  /*
   *手机号不能为空
   */
  A00466 = 'A00466',
  /*
   *手机号不正确
   */
  A00467 = 'A00467',
  /*
   *找不到用户信息
   */
  A00468 = 'A00468',
  /*
   *无法通过当前接口更新此登录帐号类型
   */
  A00469 = 'A00469',
  /*
   *此帐号已经被其他人使用，无法更改
   */
  A00470 = 'A00470',
  /*
   *删除登录帐号失败，原因：删除帐号后用户将无法再登录系统，因此必须保留至少一个登录账号
   */
  A00471 = 'A00471',
  /*
   *解绑绑定登录账号失败，找不到此账号
   */
  A004711 = 'A004711',
  /*
   *此帐号未设置密码，请使用重置密码功能
   */
  A00472 = 'A00472',
  /*
   *此账号已设置密码，请使用修改密码功能
   */
  A004721 = 'A004721',
  /*
   *旧密码校验失败，请重试
   */
  A00473 = 'A00473',
  /*
   *当前登录帐号未设置密码，无法重置其他帐号密码
   */
  A00474 = 'A00474',
  /*
   *当前帐号登录密码校验失败，请重试
   */
  A00475 = 'A00475',
  /*
   *请设置登录帐号，用户名、手机号、电子邮件必须设置一项作为登录帐号
   */
  A00476 = 'A00476',
  /*
   *请设置登录密码
   */
  A00477 = 'A00477',
  /*
   *电子邮箱不符合规则
   */
  A00478 = 'A00478',
  /*
   *找不到当前登录用户，可能用户已被管理员删除
   */
  A00479 = 'A00479',
  /*
   *未启用注册功能，无法注册用户
   */
  A00480 = 'A00480',
  /*
   *已存在此人员唯一编码
   */
  A004801 = 'A004801',
  /*
   *已存在：%s
   */
  A00481 = 'A00481',
  /*
   *未登录系统，无法继续操作，请登录后再操作
   */
  A00482 = 'A00482',
  /*
   *参数错误，找不到想要操作的对象
   */
  A00483 = 'A00483',
  /*
   *当前功能无法操作当前登录用户，请从正确的功能入口操作
   */
  A00484 = 'A00484',
  /*
   *参数错误，未找到参数信息
   */
  A00485 = 'A00485',
  /*
   *疑似修改键名操作，但未找到旧键名设置参数数据
   */
  A004851 = 'A004851',
  /*
   *键名冲突，疑似想要新增一个已经存在的键名
   */
  A004852 = 'A004852',
  /*
   *不允许修改系统参数键名
   */
  A004853 = 'A004853',
  /*
   *请求参数错误，不支持该请求
   */
  A00486 = 'A00486',
  /*
   *构建响应Headers错误
   */
  A00487 = 'A00487',
  /*
   *构建响应Headers错误，文件不存在
   */
  A004871 = 'A004871',
  /*
   *缺少值信息
   */
  A00488 = 'A00488',
  /*
   *无法通过角色检查
   */
  A00489 = 'A00489',
  /*
   *规则调试失败
   */
  A00490 = 'A00490',
  /*
   *执行预览规则失败
   */
  A00491 = 'A00491',
  /*
   *无法通过角色检查
   */
  A00492 = 'A00492',
  /*
   *此邮箱未注册
   */
  A00493 = 'A00493',
  /*
   *此用户名未注册
   */
  A004931 = 'A004931',
  /*
   *未读取到请求参数数据
   */
  A00494 = 'A00494',
  /*
   *无法读取请求数据，请确认传参方式正确
   */
  A00495 = 'A00495',
  /*
   *请输入用户名和密码
   */
  A00496 = 'A00496',
  /*
   *请传入手机号信息
   */
  A00497 = 'A00497',
  /*
   *请传入电子邮箱信息
   */
  A004971 = 'A004971',
  /*
   *用户验证失败
   */
  A00498 = 'A00498',
  /*
   *绑定用户失败，请稍候重试
   */
  A00499 = 'A00499',
  /*
   *找不到微信小程序配置参数
   */
  A00500 = 'A00500',
  /*
   *无法解析微信服务器返回的数据，请稍候重试
   */
  A00501 = 'A00501',
  /*
   *请求微信服务器错误，请稍候重试
   */
  A00502 = 'A00502',
  /*
   *小程序登录缺失参数，请传入 code
   */
  A00503 = 'A00503',
  /*
   *小程序登录失败，无法从微信服务器解析到返回数据
   */
  A00504 = 'A00504',
  /*
   *获取小程序用户信息错误，%s
   */
  A00506 = 'A00506',
  /*
   *未绑定系统用户
   */
  A00507 = 'A00507',
  /*
   *小程序未传入用户基础信息
   */
  A00508 = 'A00508',
  /*
   *注册用户失败，请稍候重试
   */
  A00509 = 'A00509',
  /*
   *解密用户数据失败
   */
  A00510 = 'A00510',
  /*
   *此手机号未注册
   */
  A00511 = 'A00511',
  /*
   *微信登录失败，未找到 code
   */
  A00512 = 'A00512',
  /*
   *微信登录失败，无法解析出有效数据
   */
  A00513 = 'A00513',
  /*
   *获取微信登录配置失败
   */
  A00514 = 'A00514',
  /*
   *微信登录已过期，请重新登录
   */
  A00515 = 'A00515',
  /*
   *微信登录失败，请传入 state 参数
   */
  A00516 = 'A00516',
  /*
   *找不到微信公众号配置参数
   */
  A00517 = 'A00517',
  /*
   *获取微信公众号用户信息错误，[%s] %s
   */
  A00518 = 'A00518',
  /*
   *微信登录二维码已过期，请重新扫码登录
   */
  A00519 = 'A00519',
  /*
   *Key 在内置清单中，无法使用此 Key，请更换其他 Key
   */
  A00600 = 'A00600',
  /*
   *找不到IP访问控制配置
   */
  A00700 = 'A00700',
  /*
   *您的IP受到限制无法访问系统
   */
  A00701 = 'A00701',
  /*
   *部署配置失败，请检查配置或联系系统管理员
   */
  A00702 = 'A00702',
  /*
   *系统内置数据，不允许修改
   */
  A00703 = 'A00703',
  /*
   *IP地址、IP网段解析失败
   */
  A00704 = 'A00704',
}

/*
// com.houkunlin.cloud.micro.dict.Whether
* 布尔值数据字典
*
* @author HouKunLin
*/
export enum Whether {
  /*
   *是
   */
  YES = 'true',
  /*
   *否
   */
  NO = 'false',
}

/*
// com.houkunlin.cloud.micro.dict.ValueType
* 值类型
*
* @author HouKunLin
*/
export enum ValueType {
  /*
   * =
   */
  STRING = 1,
  /*
   * >
   */
  INTEGER = 2,
  /*
   *小数
   */
  DECIMAL = 3,
  /*
   *原始值
   */
  RAW = 4,
}

/*
// com.houkunlin.cloud.micro.dict.Switch
* 开关
*
* @author HouKunLin
*/
export enum Switch {
  /*
   *开
   */
  ON = 'on',
  /*
   *关
   */
  OFF = 'off',
}

/*
// com.houkunlin.cloud.micro.dict.SqlCond
* 查询条件
*
* @author HouKunLin
*/
export enum SqlCond {
  /*
   * =
   */
  EQ = 'eq',
  /*
   *不等于
   */
  NEQ = 'neq',
  /*
   *大于
   */
  GT = 'gt',
  /*
   *大于等于
   */
  GE = 'ge',
  /*
   *小于
   */
  LT = 'lt',
  /*
   *小于等于
   */
  LE = 'le',
  /*
   *在集合中
   */
  IN = 'in',
  /*
   *不在集合中
   */
  NOT_IN = 'not_in',
  /*
   *在范围内
   */
  BETWEEN = 'between',
  /*
   *不在范围内
   */
  NOT_BETWEEN = 'not_between',
  /*
   *LIKE
   */
  LIKE = 'like',
  /*
   *NOT LIKE
   */
  NOT_LIKE = 'not_like',
  /*
   *IS NULL
   */
  IS_NULL = 'is_null',
  /*
   *IS NOT NULL
   */
  IS_NOT_NULL = 'is_not_null',
  /*
   *IS TRUE
   */
  IS_TRUE = 'is_true',
  /*
   *IS NOT TRUE
   */
  IS_NOT_TRUE = 'is_not_true',
  /*
   *IS FALSE
   */
  IS_FALSE = 'is_false',
  /*
   *IS NOT FALSE
   */
  IS_NOT_FALSE = 'is_not_false',
}

/*
// com.houkunlin.cloud.micro.dict.RequestMethodType
* 请求方法类型
*
* @author HouKunLin
*/
export enum RequestMethodType {
  /*
   * 全部
   */
  ALL = 'ALL',
  /*
   * GET
   */
  GET = 'GET',
  /*
   * POST
   */
  POST = 'POST',
  /*
   * PUT
   */
  PUT = 'PUT',
  /*
   * DELETE
   */
  DELETE = 'DELETE',
  /*
   * OPTIONS
   */
  OPTIONS = 'OPTIONS',
}

/*
// com.houkunlin.cloud.micro.dict.RegionLevelType
* 区划代码级别
*
* @author HouKunLin
*/
export enum RegionLevelType {
  /*
   * 省
   */
  PROVINCE = 1,
  /*
   * 市
   */
  CITY = 2,
  /*
   * 区（县）
   */
  COUNTY = 3,
  /*
   * 街道（乡镇）
   */
  TOWN = 4,
  /*
   * 居委会（村委会）
   */
  STREET = 5,
}

/*
// com.houkunlin.cloud.micro.dict.RegionCategoryType
* 区划代码类型
*
* @author HouKunLin
*/
export enum RegionCategoryType {
  /*
   * 中华人民共和国行政区划代码
   */
  GB2260 = 1,
  /*
   * 中华人民共和国行政区划代码(县级以下)：县以下行政区划代码编制规则
   */
  GB10114_88 = 2,
  /*
   * 国际标准代码(国家或地区的主要子行政区)
   */
  ISO3166_2 = 3,
  /*
   * 国际标准代码(中国香港)
   */
  ISO3166_2_CN_HK = 4,
  /*
   * 国际标准代码(中国澳门)
   */
  ISO3166_2_CN_MO = 5,
  /*
   * 国际标准代码(中国台湾)
   */
  ISO3166_2_CN_TW = 6,
}

/*
// com.houkunlin.cloud.micro.dict.QRCodeStatusEnum
* 二维码状态
*
* @author HouKunLin
*/
export enum QRCodeStatusEnum {
  /*
   * 默认：请扫码
   */
  NORMAL = 1,
  /*
   * 已扫码，请在手机上确认
   */
  SCAN = 2,
  /*
   * 取消授权
   */
  CANCEL = 3,
  /*
   * 登录成功
   */
  SUCCESS = 4,
  /*
   * 用户未注册
   */
  NOT_REGISTER = 5,
  /*
   * 登录失败，服务错误
   */
  ERROR = 6,
}

/*
// com.houkunlin.cloud.micro.dict.OssTypeEnum
* OSS 存储类型
*
* @author HouKunLin
*/
export enum OssTypeEnum {
  /*
   * 本地
   */
  LOCAL = 1,
  /*
   * MinIO
   */
  MIN_IO = 2,
  /*
   * 阿里云OSS
   */
  ALI_YUN = 3,
  /*
   * 腾讯云COS
   */
  TENCENT = 4,
  /*
   * 七牛云Kodo
   */
  QI_NIU = 5,
  /*
   * 百度云BOS
   */
  BAIDU = 6,
}

/*
// com.houkunlin.cloud.micro.dict.MenuType
* 菜单类型
*
* @author HouKunLin
*/
export enum MenuType {
  /*
   * 目录
   */
  DIRECTORY = 1,
  /*
   * 菜单（站内页面）
   */
  MENU_INTERNAL_PATH = 2,
  /*
   * 菜单（外部链接）
   */
  MENU_EXTERNAL_PATH = 3,
  /*
   * 菜单（iframe嵌套）
   */
  MENU_IFRAME_PATH = 4,
}

/*
// com.houkunlin.cloud.micro.dict.MatchModeType
* IP访问控制匹配模式
*
* @author HouKunLin
*/
export enum MatchModeType {
  /*
   * 白名单
   */
  WHITELIST = 1,
  /*
   * 黑名单
   */
  BLACKLIST = 2,
}

/*
// com.houkunlin.cloud.micro.dict.LoginLogType
* @author HouKunLin
*/
export enum LoginLogType {
  /*
   * 登录成功
   */
  LOGIN_SUCCESS = 1,
  /*
   * 退出登录
   */
  LOGOUT_SUCCESS = 2,
  /*
   * 登录失败
   */
  LOGIN_FAILURE = 3,
  /*
   * 用户注册
   */
  REGISTER = 4,
}

/*
// com.houkunlin.cloud.micro.dict.LoginAccountType
* @author HouKunLin
*/
export enum LoginAccountType {
  /*
   * 用户名
   */
  USERNAME = 1,
  /*
   * 手机号
   */
  PHONE = 2,
  /*
   * 电子邮件
   */
  EMAIL = 3,
  /*
   * 微信小程序 登录
   */
  WE_CHAT_MINI_PROGRAM = 4,
  /*
   * 微信公众号 网页登录
   */
  WE_CHAT_OFFICIAL_ACCOUNT = 5,
  /*
   * 微信开放平台网站应用 登录
   */
  WE_CHAT_OPEN_PLATFORM_WEBSITE_APP = 6,
}

/*
// com.houkunlin.cloud.micro.dict.Layout
* 垂直和水平布局
*
* @author HouKunLin
*/
export enum Layout {
  /*
   *horizontal
   */
  HORIZONTAL = 'HORIZONTAL',
  /*
   *vertical
   */
  VERTICAL = 'VERTICAL',
}

/*
// com.houkunlin.cloud.micro.dict.InstanceRuntimeStatusEnum
* 流程状态
*
* @author HouKunLin
*/
export enum InstanceRuntimeStatusEnum {
  /*
   * 全部
   */
  ALL = 0,
  /*
   * 已激活
   */
  ACTIVE = 1,
  /*
   * 被挂起
   */
  SUSPENDED = 2,
}

/*
// com.houkunlin.cloud.micro.dict.InstanceHistoryStatusEnum
* 流程状态
*
* @author HouKunLin
*/
export enum InstanceHistoryStatusEnum {
  /*
   * 全部
   */
  ALL = 0,
  /*
   * 未完成
   */
  RUNTIME = 1,
  /*
   * 历史（已完成或已作废）
   */
  HISTORY = 2,
  /*
   * 正常结束
   */
  FINISHED = 3,
  /*
   * 已被作废
   */
  DISUSE = 4,
}

/*
// com.houkunlin.cloud.micro.dict.ImageType
* 图片类型
*
* @author HouKunLin
*/
export enum ImageType {
  /*
   * JPEG
   */
  JPEG = 'jpg',
  /*
   * PNG
   */
  PNG = 'png',
}

/*
// com.houkunlin.cloud.micro.dict.FormatMonitorType
* 长整型、整型 格式化输出格式
*
* @author HouKunLin
*/
export enum FormatMonitorType {
  /*
   *存储容量
   */
  BYTES = 'BYTES',
  /*
   *频率
   */
  HZ = 'HZ',
  /*
   *经过的秒数
   */
  ELAPSED_SECS = 'ELAPSED_SECS',
}

/*
// com.houkunlin.cloud.micro.dict.FieldWidth
* 输入框宽度
*
* @author HouKunLin
*/
export enum FieldWidth {
  /*
   *xs
   */
  XS = 'XS',
  /*
   *sm
   */
  SM = 'SM',
  /*
   *md
   */
  MD = 'MD',
  /*
   *lg
   */
  LG = 'LG',
  /*
   *xl
   */
  XL = 'XL',
}

/*
// com.houkunlin.cloud.micro.dict.DocTplType
* 模板文档类型
*
* @author HouKunLin
*/
export enum DocTplType {
  /*
   * Word文档
   */
  DOCX = '01',
  /*
   * 电子表格
   */
  XLSX = '02',
  /*
   * PDF文档
   */
  PDF = '03',
  /*
   * HTML文档
   */
  HTML = '04',
}

/*
// com.houkunlin.cloud.micro.dict.DocTplDataSource
* 模板文档类型
*
* @author HouKunLin
*/
export enum DocTplDataSource {
  /*
   * 数据库SQL语句
   */
  SQL = '01',
  /*
   * HTTP API JSON
   */
  HTTP_API_JSON = '02',
  /*
   * HTTP 请求第三方
   */
  HTTP_REQUEST = '03',
}

/*
// com.houkunlin.cloud.micro.dict.DataScopeType
* 数据权限范围系统枚举对象
*
* @author HouKunLin
*/
export enum DataScopeType {
  /*
   * 仅本人的数据权限
   */
  SELF = 1,
  /*
   * 仅本部门的数据权限
   */
  SELF_UNIT = 2,
  /*
   * 仅下级部门的数据权限
   */
  SELF_UNIT_ONLY_CHILD = 3,
  /*
   * 仅本部门和下级部门的数据权限
   */
  SELF_UNIT_ALL_CHILD = 4,
  /*
   * 全部数据权限
   */
  ALL = 8,
}

/*
// com.houkunlin.cloud.micro.dict.BinaryDataForwardType
* 二进制数据转发类型
*
* @author HouKunLin
*/
export enum BinaryDataForwardType {
  /*
   *301 重定向
   */
  MOVED_PERMANENTLY = 1,
  /*
   *302 临时重定向
   */
  FOUND = 2,
  /*
   *内部转发
   */
  CONTENT = 3,
}

/*
// com.houkunlin.cloud.micro.dict.AndOr
* 连接符
*
* @author HouKunLin
*/
export enum AndOr {
  /*
   * =
   */
  AND = 'AND',
  /*
   * >
   */
  OR = 'OR',
}

/*
// com.houkunlin.cloud.micro.plugin.DataScopeColumnType
* 数据权限字段类型
*
* @author HouKunLin
*/
export enum DataScopeColumnType {
  /*
   * 用户ID字段
   */
  USER_ID = 'USER_ID',
  /*
   * 机构ID字段
   */
  ORG_UNIT_ID = 'ORG_UNIT_ID',
}
