var events_c12a15a8_c380_4b28_8144_256cba95f760 = 
{
	"commonEvent": {
		"加点事件": [
			{
				"type": "comment",
				"text": "通过传参，flag:arg1 表示当前应该的加点数值"
			},
			{
				"type": "choices",
				"choices": [
					{
						"text": "攻击+${1*flag:arg1}",
						"action": [
							{
								"type": "setValue",
								"name": "status:atk",
								"operator": "+=",
								"value": "1*flag:arg1"
							}
						]
					},
					{
						"text": "防御+${2*flag:arg1}",
						"action": [
							{
								"type": "setValue",
								"name": "status:def",
								"operator": "+=",
								"value": "2*flag:arg1"
							}
						]
					},
					{
						"text": "生命+${200*flag:arg1}",
						"action": [
							{
								"type": "setValue",
								"name": "status:hp",
								"operator": "+=",
								"value": "200*flag:arg1"
							}
						]
					}
				]
			}
		],
		"回收钥匙商店": [
			{
				"type": "comment",
				"text": "此事件在全局商店中被引用了(全局商店keyShop)"
			},
			{
				"type": "comment",
				"text": "解除引用前勿删除此事件"
			},
			{
				"type": "comment",
				"text": "玩家在快捷列表（V键）中可以使用本公共事件"
			},
			{
				"type": "while",
				"condition": "1",
				"data": [
					{
						"type": "choices",
						"text": "\t[商人,trader]你有多余的钥匙想要出售吗？",
						"choices": [
							{
								"text": "黄钥匙（10金币）",
								"color": [
									255,
									255,
									0,
									1
								],
								"action": [
									{
										"type": "if",
										"condition": "item:yellowKey >= 1",
										"true": [
											{
												"type": "setValue",
												"name": "item:yellowKey",
												"operator": "-=",
												"value": "1"
											},
											{
												"type": "setValue",
												"name": "status:money",
												"operator": "+=",
												"value": "10"
											}
										],
										"false": [
											"\t[商人,trader]你没有黄钥匙！"
										]
									}
								]
							},
							{
								"text": "蓝钥匙（50金币）",
								"color": [
									0,
									0,
									255,
									1
								],
								"action": [
									{
										"type": "if",
										"condition": "item:blueKey >= 1",
										"true": [
											{
												"type": "setValue",
												"name": "item:blueKey",
												"operator": "-=",
												"value": "1"
											},
											{
												"type": "setValue",
												"name": "status:money",
												"operator": "+=",
												"value": "50"
											}
										],
										"false": [
											"\t[商人,trader]你没有蓝钥匙！"
										]
									}
								]
							},
							{
								"text": "离开",
								"action": [
									{
										"type": "exit"
									}
								]
							}
						]
					}
				]
			}
		],
		"超越 - 初阶": [
			{
				"type": "choices",
				"text": "准备好将自身的领悟臻至极致了吗？\n请选择要进行【超越】的领悟！\n\r[gold]初阶领悟可以进行3次超越，前两次提升基础效力的1/4，第三次提升基础效力的1/2。\r",
				"choices": [
					{
						"text": "${Math.pow(2,flag:liuli)*15} 琉璃【当前为${flag:liuli}次超越】",
						"icon": "I601",
						"color": [
							117,
							144,
							122,
							1
						],
						"condition": "flag:liuli<3",
						"action": [
							{
								"type": "if",
								"condition": "(item:I601==1)",
								"true": [
									{
										"type": "confirm",
										"default": true,
										"text": "确认要超越当前领悟吗？",
										"yes": [
											{
												"type": "if",
												"condition": "(status:money>=Math.pow(2,flag:liuli)*15)",
												"true": [
													{
														"type": "setValue",
														"name": "status:money",
														"operator": "-=",
														"value": "Math.pow(2,flag:liuli)*15"
													},
													{
														"type": "setValue",
														"name": "item:I752",
														"operator": "+=",
														"value": "1"
													},
													{
														"type": "setValue",
														"name": "item:I601",
														"operator": "-=",
														"value": "1"
													},
													{
														"type": "setValue",
														"name": "flag:liuli",
														"operator": "+=",
														"value": "1"
													},
													"超越成功！"
												],
												"false": [
													"领悟点数不足。"
												]
											}
										],
										"no": []
									}
								],
								"false": [
									{
										"type": "switch",
										"condition": "flag:liuli",
										"caseList": [
											{
												"case": "0",
												"action": [
													"未获得该领悟。",
													{
														"type": "comment",
														"text": "当判别值是值的场合执行此事件"
													}
												]
											},
											{
												"case": "1",
												"action": [
													{
														"type": "confirm",
														"default": true,
														"text": "确认要超越当前领悟吗？",
														"yes": [
															{
																"type": "if",
																"condition": "(status:money>=Math.pow(2,flag:liuli)*15)",
																"true": [
																	{
																		"type": "setValue",
																		"name": "status:money",
																		"operator": "-=",
																		"value": "Math.pow(2,flag:liuli)*15"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I753",
																		"operator": "+=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I752",
																		"operator": "-=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "flag:liuli",
																		"operator": "+=",
																		"value": "1"
																	},
																	"超越成功！"
																],
																"false": [
																	"领悟点数不足。"
																]
															}
														],
														"no": []
													}
												]
											},
											{
												"case": "2",
												"action": [
													{
														"type": "confirm",
														"default": true,
														"text": "确认要超越当前领悟吗？",
														"yes": [
															{
																"type": "if",
																"condition": "(status:money>=Math.pow(2,flag:liuli)*15)",
																"true": [
																	{
																		"type": "setValue",
																		"name": "status:money",
																		"operator": "-=",
																		"value": "Math.pow(2,flag:liuli)*15"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I754",
																		"operator": "+=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I753",
																		"operator": "-=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "flag:liuli",
																		"operator": "+=",
																		"value": "1"
																	},
																	"超越成功！",
																	"该领悟至此达到最大等级！\n之后将不再显示在超越事件中。"
																],
																"false": [
																	"领悟点数不足。"
																]
															}
														],
														"no": []
													}
												]
											}
										]
									}
								]
							}
						]
					},
					{
						"text": "${Math.pow(2,flag:miguo)*20} 秘果【当前为${flag:miguo}次超越】",
						"icon": "I602",
						"color": [
							216,
							209,
							145,
							1
						],
						"condition": "flag:miguo<3",
						"action": [
							{
								"type": "if",
								"condition": "(item:I602==1)",
								"true": [
									{
										"type": "confirm",
										"default": true,
										"text": "确认要超越当前领悟吗？",
										"yes": [
											{
												"type": "if",
												"condition": "(status:money>=Math.pow(2,flag:miguo)*20)",
												"true": [
													{
														"type": "setValue",
														"name": "status:money",
														"operator": "-=",
														"value": "Math.pow(2,flag:miguo)*20"
													},
													{
														"type": "setValue",
														"name": "item:I755",
														"operator": "+=",
														"value": "1"
													},
													{
														"type": "setValue",
														"name": "item:I602",
														"operator": "-=",
														"value": "1"
													},
													{
														"type": "setValue",
														"name": "flag:miguo",
														"operator": "+=",
														"value": "1"
													},
													"超越成功！"
												],
												"false": [
													"领悟点数不足。"
												]
											}
										],
										"no": []
									}
								],
								"false": [
									{
										"type": "switch",
										"condition": "flag:miguo",
										"caseList": [
											{
												"case": "0",
												"action": [
													"未获得该领悟。",
													{
														"type": "comment",
														"text": "当判别值是值的场合执行此事件"
													}
												]
											},
											{
												"case": "1",
												"action": [
													{
														"type": "confirm",
														"default": true,
														"text": "确认要超越当前领悟吗？",
														"yes": [
															{
																"type": "if",
																"condition": "(status:money>=Math.pow(2,flag:miguo)*20)",
																"true": [
																	{
																		"type": "setValue",
																		"name": "status:money",
																		"operator": "-=",
																		"value": "Math.pow(2,flag:miguo)*20"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I756",
																		"operator": "+=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I755",
																		"operator": "-=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "flag:miguo",
																		"operator": "+=",
																		"value": "1"
																	},
																	"超越成功！"
																],
																"false": [
																	"领悟点数不足。"
																]
															}
														],
														"no": []
													}
												]
											},
											{
												"case": "2",
												"action": [
													{
														"type": "confirm",
														"default": true,
														"text": "确认要超越当前领悟吗？",
														"yes": [
															{
																"type": "if",
																"condition": "(status:money>=Math.pow(2,flag:miguo)*20)",
																"true": [
																	{
																		"type": "setValue",
																		"name": "status:money",
																		"operator": "-=",
																		"value": "Math.pow(2,flag:miguo)*20"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I757",
																		"operator": "+=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I756",
																		"operator": "-=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "flag:miguo",
																		"operator": "+=",
																		"value": "1"
																	},
																	"超越成功！",
																	"该领悟至此达到最大等级！\n之后将不再显示在超越事件中。"
																],
																"false": [
																	"领悟点数不足。"
																]
															}
														],
														"no": []
													}
												]
											}
										]
									}
								]
							}
						]
					},
					{
						"text": "${Math.pow(2,flag:qingling)*25} 清灵【当前为${flag:qingling}次超越】",
						"icon": "I588",
						"color": [
							141,
							228,
							144,
							1
						],
						"condition": "flag:qingling<3",
						"action": [
							{
								"type": "if",
								"condition": "(item:I588==1)",
								"true": [
									{
										"type": "confirm",
										"default": true,
										"text": "确认要超越当前领悟吗？",
										"yes": [
											{
												"type": "if",
												"condition": "(status:money>=Math.pow(2,flag:qingling)*25)",
												"true": [
													{
														"type": "setValue",
														"name": "status:money",
														"operator": "-=",
														"value": "Math.pow(2,flag:qingling)*25"
													},
													{
														"type": "setValue",
														"name": "item:I743",
														"operator": "+=",
														"value": "1"
													},
													{
														"type": "setValue",
														"name": "item:I588",
														"operator": "-=",
														"value": "1"
													},
													{
														"type": "setValue",
														"name": "flag:qingling",
														"operator": "+=",
														"value": "1"
													},
													"超越成功！"
												],
												"false": [
													"领悟点数不足。"
												]
											}
										],
										"no": []
									}
								],
								"false": [
									{
										"type": "switch",
										"condition": "flag:qingling",
										"caseList": [
											{
												"case": "0",
												"action": [
													"未获得该领悟。",
													{
														"type": "comment",
														"text": "当判别值是值的场合执行此事件"
													}
												]
											},
											{
												"case": "1",
												"action": [
													{
														"type": "confirm",
														"default": true,
														"text": "确认要超越当前领悟吗？",
														"yes": [
															{
																"type": "if",
																"condition": "(status:money>=Math.pow(2,flag:qingling)*25)",
																"true": [
																	{
																		"type": "setValue",
																		"name": "status:money",
																		"operator": "-=",
																		"value": "Math.pow(2,flag:qingling)*25"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I744",
																		"operator": "+=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I743",
																		"operator": "-=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "flag:qingling",
																		"operator": "+=",
																		"value": "1"
																	},
																	"超越成功！"
																],
																"false": [
																	"领悟点数不足。"
																]
															}
														],
														"no": []
													}
												]
											},
											{
												"case": "2",
												"action": [
													{
														"type": "confirm",
														"default": true,
														"text": "确认要超越当前领悟吗？",
														"yes": [
															{
																"type": "if",
																"condition": "(status:money>=Math.pow(2,flag:qingling)*25)",
																"true": [
																	{
																		"type": "setValue",
																		"name": "status:money",
																		"operator": "-=",
																		"value": "Math.pow(2,flag:qingling)*25"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I745",
																		"operator": "+=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I744",
																		"operator": "-=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "flag:qingling",
																		"operator": "+=",
																		"value": "1"
																	},
																	"超越成功！",
																	"该领悟至此达到最大等级！\n之后将不再显示在超越事件中。"
																],
																"false": [
																	"领悟点数不足。"
																]
															}
														],
														"no": []
													}
												]
											}
										]
									}
								]
							}
						]
					},
					{
						"text": "${Math.pow(2,flag:xueyu)*30} 血雨【当前为${flag:xueyu}次超越】",
						"icon": "I590",
						"color": [
							228,
							141,
							175,
							1
						],
						"condition": "flag:xueyu<3",
						"action": [
							{
								"type": "if",
								"condition": "(item:I590==1)",
								"true": [
									{
										"type": "confirm",
										"default": true,
										"text": "确认要超越当前领悟吗？",
										"yes": [
											{
												"type": "if",
												"condition": "(status:money>=Math.pow(2,flag:xueyu)*30)",
												"true": [
													{
														"type": "setValue",
														"name": "status:money",
														"operator": "-=",
														"value": "Math.pow(2,flag:xueyu)*30"
													},
													{
														"type": "setValue",
														"name": "item:I749",
														"operator": "+=",
														"value": "1"
													},
													{
														"type": "setValue",
														"name": "item:I590",
														"operator": "-=",
														"value": "1"
													},
													{
														"type": "setValue",
														"name": "flag:xueyu",
														"operator": "+=",
														"value": "1"
													},
													"超越成功！"
												],
												"false": [
													"领悟点数不足。"
												]
											}
										],
										"no": []
									}
								],
								"false": [
									{
										"type": "switch",
										"condition": "flag:xueyu",
										"caseList": [
											{
												"case": "0",
												"action": [
													"未获得该领悟。",
													{
														"type": "comment",
														"text": "当判别值是值的场合执行此事件"
													}
												]
											},
											{
												"case": "1",
												"action": [
													{
														"type": "confirm",
														"default": true,
														"text": "确认要超越当前领悟吗？",
														"yes": [
															{
																"type": "if",
																"condition": "(status:money>=Math.pow(2,flag:xueyu)*30)",
																"true": [
																	{
																		"type": "setValue",
																		"name": "status:money",
																		"operator": "-=",
																		"value": "Math.pow(2,flag:xueyu)*30"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I750",
																		"operator": "+=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I749",
																		"operator": "-=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "flag:xueyu",
																		"operator": "+=",
																		"value": "1"
																	},
																	"超越成功！"
																],
																"false": [
																	"领悟点数不足。"
																]
															}
														],
														"no": []
													}
												]
											},
											{
												"case": "2",
												"action": [
													{
														"type": "confirm",
														"default": true,
														"text": "确认要超越当前领悟吗？",
														"yes": [
															{
																"type": "if",
																"condition": "(status:money>=Math.pow(2,flag:xueyu)*30)",
																"true": [
																	{
																		"type": "setValue",
																		"name": "status:money",
																		"operator": "-=",
																		"value": "Math.pow(2,flag:xueyu)*30"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I751",
																		"operator": "+=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I750",
																		"operator": "-=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "flag:xueyu",
																		"operator": "+=",
																		"value": "1"
																	},
																	"超越成功！",
																	"该领悟至此达到最大等级！\n之后将不再显示在超越事件中。"
																],
																"false": [
																	"领悟点数不足。"
																]
															}
														],
														"no": []
													}
												]
											}
										]
									}
								]
							}
						]
					},
					{
						"text": "${Math.pow(2,flag:leicai)*40} 雷裁【当前为${flag:leicai}次超越】",
						"icon": "I589",
						"color": [
							187,
							141,
							228,
							1
						],
						"condition": "flag:leicai<3",
						"action": [
							{
								"type": "if",
								"condition": "(item:I589==1)",
								"true": [
									{
										"type": "confirm",
										"default": true,
										"text": "确认要超越当前领悟吗？",
										"yes": [
											{
												"type": "if",
												"condition": "(status:money>=Math.pow(2,flag:leicai)*40)",
												"true": [
													{
														"type": "setValue",
														"name": "status:money",
														"operator": "-=",
														"value": "Math.pow(2,flag:leicai)*40"
													},
													{
														"type": "setValue",
														"name": "item:I746",
														"operator": "+=",
														"value": "1"
													},
													{
														"type": "setValue",
														"name": "item:I589",
														"operator": "-=",
														"value": "1"
													},
													{
														"type": "setValue",
														"name": "flag:leicai",
														"operator": "+=",
														"value": "1"
													},
													"超越成功！"
												],
												"false": [
													"领悟点数不足。"
												]
											}
										],
										"no": []
									}
								],
								"false": [
									{
										"type": "switch",
										"condition": "flag:leicai",
										"caseList": [
											{
												"case": "0",
												"action": [
													"未获得该领悟。",
													{
														"type": "comment",
														"text": "当判别值是值的场合执行此事件"
													}
												]
											},
											{
												"case": "1",
												"action": [
													{
														"type": "confirm",
														"default": true,
														"text": "确认要超越当前领悟吗？",
														"yes": [
															{
																"type": "if",
																"condition": "(status:money>=Math.pow(2,flag:leicai)*40)",
																"true": [
																	{
																		"type": "setValue",
																		"name": "status:money",
																		"operator": "-=",
																		"value": "Math.pow(2,flag:leicai)*40"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I747",
																		"operator": "+=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I746",
																		"operator": "-=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "flag:leicai",
																		"operator": "+=",
																		"value": "1"
																	},
																	"超越成功！"
																],
																"false": [
																	"领悟点数不足。"
																]
															}
														],
														"no": []
													}
												]
											},
											{
												"case": "2",
												"action": [
													{
														"type": "confirm",
														"default": true,
														"text": "确认要超越当前领悟吗？",
														"yes": [
															{
																"type": "if",
																"condition": "(status:money>=Math.pow(2,flag:leicai)*40)",
																"true": [
																	{
																		"type": "setValue",
																		"name": "status:money",
																		"operator": "-=",
																		"value": "Math.pow(2,flag:leicai)*40"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I748",
																		"operator": "+=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I747",
																		"operator": "-=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "flag:leicai",
																		"operator": "+=",
																		"value": "1"
																	},
																	"超越成功！",
																	"该领悟至此达到最大等级！\n之后将不再显示在超越事件中。"
																],
																"false": [
																	"领悟点数不足。"
																]
															}
														],
														"no": []
													}
												]
											}
										]
									}
								]
							}
						]
					},
					{
						"text": "离去…",
						"condition": "EvalString_default",
						"action": []
					}
				]
			}
		],
		"升华 - 初阶": [
			{
				"type": "choices",
				"text": "可以在此进行初阶领悟升华。\n每进行一次初阶升华，\n\r[gold]你的三围属性都将得到一个0.1倍的加成。\r",
				"choices": [
					{
						"text": "清灵、琉璃、秘果 - 琉璃灵果",
						"color": [
							74,
							178,
							130,
							1
						],
						"condition": "flag:chujie1==0",
						"action": [
							{
								"type": "choices",
								"text": "琉璃灵果：\n进阶层次的战复术，能够进行战地急救。\n战前恢复相当于对手攻防之和8倍的生命，并使每点护盾的效力提升为3倍。\n升华后，用于升华的低阶技能都将消失。\n确定要升华为该技能吗？",
								"choices": [
									{
										"text": "是",
										"color": [
											255,
											215,
											0,
											1
										],
										"action": [
											{
												"type": "setValue",
												"name": "item:I745",
												"value": "0"
											},
											{
												"type": "setValue",
												"name": "item:I754",
												"value": "0"
											},
											{
												"type": "setValue",
												"name": "item:I757",
												"value": "0"
											},
											{
												"type": "setValue",
												"name": "item:I591",
												"value": "1"
											},
											{
												"type": "setValue",
												"name": "flag:chujie1",
												"value": "1"
											},
											{
												"type": "setValue",
												"name": "flag:chujieshenghua",
												"operator": "+=",
												"value": "1"
											},
											{
												"type": "setValue",
												"name": "item:I821",
												"operator": "+=",
												"value": "0.1"
											},
											"升华成功！\n此后该项将不再显示在升华面板中。"
										]
									},
									{
										"text": "否",
										"color": [
											255,
											0,
											47,
											1
										],
										"action": []
									}
								]
							}
						]
					},
					{
						"text": "雷裁、血雨 - 唤雨雷暴",
						"color": [
							154,
							59,
							160,
							1
						],
						"condition": "flag:chujie2==0",
						"action": [
							{
								"type": "choices",
								"text": "唤雨雷暴：\n技艺纯熟的魔导士的领悟，能影响一定范围内的天气。\n每回合以50%的伤害发动三次攻击（不受超越影响），并使对方每回合损失最大生命的千分之2，生命损失持续100回合。\n升华后，用于升华的低阶技能都将消失。\n确定要升华为该技能吗？",
								"choices": [
									{
										"text": "是",
										"color": [
											255,
											215,
											0,
											1
										],
										"action": [
											{
												"type": "setValue",
												"name": "item:I748",
												"value": "0"
											},
											{
												"type": "setValue",
												"name": "item:I751",
												"value": "0"
											},
											{
												"type": "setValue",
												"name": "item:I592",
												"value": "1"
											},
											{
												"type": "setValue",
												"name": "flag:chujie2",
												"value": "1"
											},
											{
												"type": "setValue",
												"name": "flag:chujieshenghua",
												"operator": "+=",
												"value": "1"
											},
											{
												"type": "setValue",
												"name": "item:I821",
												"operator": "+=",
												"value": "0.1"
											},
											"升华成功！\n此后该项将不再显示在升华面板中。"
										]
									},
									{
										"text": "否",
										"color": [
											255,
											0,
											47,
											1
										],
										"action": []
									}
								]
							}
						]
					},
					{
						"text": "离去…",
						"color": [
							255,
							255,
							255,
							1
						],
						"action": []
					}
				]
			}
		],
		"进入心之境界": [
			{
				"type": "changeFloor",
				"floorId": "Heart",
				"loc": [
					6,
					8
				],
				"direction": "down"
			}
		],
		"超越 - 中阶": [
			{
				"type": "choices",
				"text": "请选择要进行【超越】的领悟！\n\r[gold]中阶领悟可以进行5次超越，前两次提升基础效力的1/5，后三次提升基础效力的1/4。\n如果是包含上限值的领悟，则第1、2、5次提升基础效力，第3、4次提升上限。\r",
				"choices": [
					{
						"text": "${Math.pow(2,flag:yuyanzhe)*1000} 预言者【当前为${flag:yuyanzhe}次超越】",
						"icon": "I596",
						"color": [
							141,
							210,
							228,
							1
						],
						"condition": "flag:yuyanzhe<5",
						"action": [
							{
								"type": "if",
								"condition": "(item:I596==1)",
								"true": [
									{
										"type": "confirm",
										"default": true,
										"text": "确认要超越当前领悟吗？",
										"yes": [
											{
												"type": "if",
												"condition": "(status:money>=Math.pow(2,flag:yuyanzhe)*1000)",
												"true": [
													{
														"type": "setValue",
														"name": "status:money",
														"operator": "-=",
														"value": "Math.pow(2,flag:yuyanzhe)*1000"
													},
													{
														"type": "setValue",
														"name": "item:I832",
														"operator": "+=",
														"value": "1"
													},
													{
														"type": "setValue",
														"name": "item:I596",
														"operator": "-=",
														"value": "1"
													},
													{
														"type": "setValue",
														"name": "flag:yuyanzhe",
														"operator": "+=",
														"value": "1"
													},
													"超越成功！"
												],
												"false": [
													"领悟点数不足。"
												]
											}
										],
										"no": []
									}
								],
								"false": [
									{
										"type": "switch",
										"condition": "flag:yuyanzhe",
										"caseList": [
											{
												"case": "0",
												"action": [
													"未获得该领悟。",
													{
														"type": "comment",
														"text": "当判别值是值的场合执行此事件"
													}
												]
											},
											{
												"case": "1",
												"action": [
													{
														"type": "confirm",
														"default": true,
														"text": "确认要超越当前领悟吗？",
														"yes": [
															{
																"type": "if",
																"condition": "(status:money>=Math.pow(2,flag:yuyanzhe)*1000)",
																"true": [
																	{
																		"type": "setValue",
																		"name": "status:money",
																		"operator": "-=",
																		"value": "Math.pow(2,flag:yuyanzhe)*1000"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I833",
																		"operator": "+=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I832",
																		"operator": "-=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "flag:yuyanzhe",
																		"operator": "+=",
																		"value": "1"
																	},
																	"超越成功！"
																],
																"false": [
																	"领悟点数不足。"
																]
															}
														],
														"no": []
													}
												]
											},
											{
												"case": "2",
												"action": [
													{
														"type": "confirm",
														"default": true,
														"text": "确认要超越当前领悟吗？",
														"yes": [
															{
																"type": "if",
																"condition": "(status:money>=Math.pow(2,flag:yuyanzhe)*1000)",
																"true": [
																	{
																		"type": "setValue",
																		"name": "status:money",
																		"operator": "-=",
																		"value": "Math.pow(2,flag:yuyanzhe)*1000"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I834",
																		"operator": "+=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I833",
																		"operator": "-=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "flag:yuyanzhe",
																		"operator": "+=",
																		"value": "1"
																	},
																	"超越成功！"
																],
																"false": [
																	"领悟点数不足。"
																]
															}
														],
														"no": []
													}
												]
											},
											{
												"case": "3",
												"action": [
													{
														"type": "confirm",
														"default": true,
														"text": "确认要超越当前领悟吗？",
														"yes": [
															{
																"type": "if",
																"condition": "(status:money>=Math.pow(2,flag:yuyanzhe)*1000)",
																"true": [
																	{
																		"type": "setValue",
																		"name": "status:money",
																		"operator": "-=",
																		"value": "Math.pow(2,flag:yuyanzhe)*1000"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I835",
																		"operator": "+=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I834",
																		"operator": "-=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "flag:yuyanzhe",
																		"operator": "+=",
																		"value": "1"
																	},
																	"超越成功！"
																],
																"false": [
																	"领悟点数不足。"
																]
															}
														],
														"no": []
													}
												]
											},
											{
												"case": "4",
												"action": [
													{
														"type": "confirm",
														"default": true,
														"text": "确认要超越当前领悟吗？",
														"yes": [
															{
																"type": "if",
																"condition": "(status:money>=Math.pow(2,flag:yuyanzhe)*1000)",
																"true": [
																	{
																		"type": "setValue",
																		"name": "status:money",
																		"operator": "-=",
																		"value": "Math.pow(2,flag:yuyanzhe)*1000"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I836",
																		"operator": "+=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I835",
																		"operator": "-=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "flag:yuyanzhe",
																		"operator": "+=",
																		"value": "1"
																	},
																	"超越成功！",
																	"该领悟至此达到最大等级！\n之后将不再显示在超越事件中。"
																],
																"false": [
																	"领悟点数不足。"
																]
															}
														],
														"no": []
													}
												]
											}
										]
									}
								]
							}
						]
					},
					{
						"text": "${Math.pow(2,flag:tunshizhe)*2000} 吞食者【当前为${flag:tunshizhe}次超越】",
						"icon": "I597",
						"color": [
							236,
							126,
							101,
							1
						],
						"condition": "flag:tunshizhe<5",
						"action": [
							{
								"type": "if",
								"condition": "(item:I597==1)",
								"true": [
									{
										"type": "confirm",
										"default": true,
										"text": "确认要超越当前领悟吗？",
										"yes": [
											{
												"type": "if",
												"condition": "(status:money>=Math.pow(2,flag:tunshizhe)*2000)",
												"true": [
													{
														"type": "setValue",
														"name": "status:money",
														"operator": "-=",
														"value": "Math.pow(2,flag:tunshizhe)*2000"
													},
													{
														"type": "setValue",
														"name": "item:I837",
														"operator": "+=",
														"value": "1"
													},
													{
														"type": "setValue",
														"name": "item:I597",
														"operator": "-=",
														"value": "1"
													},
													{
														"type": "setValue",
														"name": "flag:tunshizhe",
														"operator": "+=",
														"value": "1"
													},
													"超越成功！"
												],
												"false": [
													"领悟点数不足。"
												]
											}
										],
										"no": []
									}
								],
								"false": [
									{
										"type": "switch",
										"condition": "flag:tunshizhe",
										"caseList": [
											{
												"case": "0",
												"action": [
													"未获得该领悟。",
													{
														"type": "comment",
														"text": "当判别值是值的场合执行此事件"
													}
												]
											},
											{
												"case": "1",
												"action": [
													{
														"type": "confirm",
														"default": true,
														"text": "确认要超越当前领悟吗？",
														"yes": [
															{
																"type": "if",
																"condition": "(status:money>=Math.pow(2,flag:tunshizhe)*2000)",
																"true": [
																	{
																		"type": "setValue",
																		"name": "status:money",
																		"operator": "-=",
																		"value": "Math.pow(2,flag:tunshizhe)*2000"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I838",
																		"operator": "+=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I837",
																		"operator": "-=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "flag:tunshizhe",
																		"operator": "+=",
																		"value": "1"
																	},
																	"超越成功！"
																],
																"false": [
																	"领悟点数不足。"
																]
															}
														],
														"no": []
													}
												]
											},
											{
												"case": "2",
												"action": [
													{
														"type": "confirm",
														"default": true,
														"text": "确认要超越当前领悟吗？",
														"yes": [
															{
																"type": "if",
																"condition": "(status:money>=Math.pow(2,flag:tunshizhe)*2000)",
																"true": [
																	{
																		"type": "setValue",
																		"name": "status:money",
																		"operator": "-=",
																		"value": "Math.pow(2,flag:tunshizhe)*2000"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I839",
																		"operator": "+=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I838",
																		"operator": "-=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "flag:tunshizhe",
																		"operator": "+=",
																		"value": "1"
																	},
																	"超越成功！"
																],
																"false": [
																	"领悟点数不足。"
																]
															}
														],
														"no": []
													}
												]
											},
											{
												"case": "3",
												"action": [
													{
														"type": "confirm",
														"default": true,
														"text": "确认要超越当前领悟吗？",
														"yes": [
															{
																"type": "if",
																"condition": "(status:money>=Math.pow(2,flag:tunshizhe)*2000)",
																"true": [
																	{
																		"type": "setValue",
																		"name": "status:money",
																		"operator": "-=",
																		"value": "Math.pow(2,flag:tunshizhe)*2000"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I840",
																		"operator": "+=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I839",
																		"operator": "-=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "flag:tunshizhe",
																		"operator": "+=",
																		"value": "1"
																	},
																	"超越成功！"
																],
																"false": [
																	"领悟点数不足。"
																]
															}
														],
														"no": []
													}
												]
											},
											{
												"case": "4",
												"action": [
													{
														"type": "confirm",
														"default": true,
														"text": "确认要超越当前领悟吗？",
														"yes": [
															{
																"type": "if",
																"condition": "(status:money>=Math.pow(2,flag:tunshizhe)*2000)",
																"true": [
																	{
																		"type": "setValue",
																		"name": "status:money",
																		"operator": "-=",
																		"value": "Math.pow(2,flag:tunshizhe)*2000"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I841",
																		"operator": "+=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I840",
																		"operator": "-=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "flag:tunshizhe",
																		"operator": "+=",
																		"value": "1"
																	},
																	"超越成功！",
																	"该领悟至此达到最大等级！\n之后将不再显示在超越事件中。"
																],
																"false": [
																	"领悟点数不足。"
																]
															}
														],
														"no": []
													}
												]
											}
										]
									}
								]
							}
						]
					},
					{
						"text": "${Math.pow(2,flag:kanshui)*2500} 坎水【当前为${flag:kanshui}次超越】",
						"icon": "I595",
						"color": [
							141,
							152,
							228,
							1
						],
						"condition": "flag:kanshui<5",
						"action": [
							{
								"type": "if",
								"condition": "(item:I595==1)",
								"true": [
									{
										"type": "confirm",
										"default": true,
										"text": "确认要超越当前领悟吗？",
										"yes": [
											{
												"type": "if",
												"condition": "(status:money>=Math.pow(2,flag:kanshui)*2500)",
												"true": [
													{
														"type": "setValue",
														"name": "status:money",
														"operator": "-=",
														"value": "Math.pow(2,flag:kanshui)*2500"
													},
													{
														"type": "setValue",
														"name": "item:I827",
														"operator": "+=",
														"value": "1"
													},
													{
														"type": "setValue",
														"name": "item:I595",
														"operator": "-=",
														"value": "1"
													},
													{
														"type": "setValue",
														"name": "flag:kanshui",
														"operator": "+=",
														"value": "1"
													},
													"超越成功！"
												],
												"false": [
													"领悟点数不足。"
												]
											}
										],
										"no": []
									}
								],
								"false": [
									{
										"type": "switch",
										"condition": "flag:kanshui",
										"caseList": [
											{
												"case": "0",
												"action": [
													"未获得该领悟。",
													{
														"type": "comment",
														"text": "当判别值是值的场合执行此事件"
													}
												]
											},
											{
												"case": "1",
												"action": [
													{
														"type": "confirm",
														"default": true,
														"text": "确认要超越当前领悟吗？",
														"yes": [
															{
																"type": "if",
																"condition": "(status:money>=Math.pow(2,flag:kanshui)*2500)",
																"true": [
																	{
																		"type": "setValue",
																		"name": "status:money",
																		"operator": "-=",
																		"value": "Math.pow(2,flag:kanshui)*2500"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I828",
																		"operator": "+=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I827",
																		"operator": "-=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "flag:kanshui",
																		"operator": "+=",
																		"value": "1"
																	},
																	"超越成功！"
																],
																"false": [
																	"领悟点数不足。"
																]
															}
														],
														"no": []
													}
												]
											},
											{
												"case": "2",
												"action": [
													{
														"type": "confirm",
														"default": true,
														"text": "确认要超越当前领悟吗？",
														"yes": [
															{
																"type": "if",
																"condition": "(status:money>=Math.pow(2,flag:kanshui)*2500)",
																"true": [
																	{
																		"type": "setValue",
																		"name": "status:money",
																		"operator": "-=",
																		"value": "Math.pow(2,flag:kanshui)*2500"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I829",
																		"operator": "+=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I828",
																		"operator": "-=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "flag:kanshui",
																		"operator": "+=",
																		"value": "1"
																	},
																	"超越成功！"
																],
																"false": [
																	"领悟点数不足。"
																]
															}
														],
														"no": []
													}
												]
											},
											{
												"case": "3",
												"action": [
													{
														"type": "confirm",
														"default": true,
														"text": "确认要超越当前领悟吗？",
														"yes": [
															{
																"type": "if",
																"condition": "(status:money>=Math.pow(2,flag:kanshui)*2500)",
																"true": [
																	{
																		"type": "setValue",
																		"name": "status:money",
																		"operator": "-=",
																		"value": "Math.pow(2,flag:kanshui)*2500"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I830",
																		"operator": "+=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I829",
																		"operator": "-=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "flag:kanshui",
																		"operator": "+=",
																		"value": "1"
																	},
																	"超越成功！"
																],
																"false": [
																	"领悟点数不足。"
																]
															}
														],
														"no": []
													}
												]
											},
											{
												"case": "4",
												"action": [
													{
														"type": "confirm",
														"default": true,
														"text": "确认要超越当前领悟吗？",
														"yes": [
															{
																"type": "if",
																"condition": "(status:money>=Math.pow(2,flag:kanshui)*2500)",
																"true": [
																	{
																		"type": "setValue",
																		"name": "status:money",
																		"operator": "-=",
																		"value": "Math.pow(2,flag:kanshui)*2500"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I831",
																		"operator": "+=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I830",
																		"operator": "-=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "flag:kanshui",
																		"operator": "+=",
																		"value": "1"
																	},
																	"超越成功！",
																	"该领悟至此达到最大等级！\n之后将不再显示在超越事件中。"
																],
																"false": [
																	"领悟点数不足。"
																]
															}
														],
														"no": []
													}
												]
											}
										]
									}
								]
							}
						]
					},
					{
						"text": "${Math.pow(2,flag:liulilingguo)*2500} 琉璃灵果【当前为${flag:liulilingguo}次超越】",
						"icon": "I591",
						"color": [
							66,
							239,
							46,
							1
						],
						"condition": "flag:liulilingguo<5",
						"action": [
							{
								"type": "if",
								"condition": "(item:I591==1)",
								"true": [
									{
										"type": "confirm",
										"default": true,
										"text": "确认要超越当前领悟吗？",
										"yes": [
											{
												"type": "if",
												"condition": "(status:money>=Math.pow(2,flag:liulilingguo)*2500)",
												"true": [
													{
														"type": "setValue",
														"name": "status:money",
														"operator": "-=",
														"value": "Math.pow(2,flag:liulilingguo)*2500"
													},
													{
														"type": "setValue",
														"name": "item:I842",
														"operator": "+=",
														"value": "1"
													},
													{
														"type": "setValue",
														"name": "item:I591",
														"operator": "-=",
														"value": "1"
													},
													{
														"type": "setValue",
														"name": "flag:liulilingguo",
														"operator": "+=",
														"value": "1"
													},
													"超越成功！"
												],
												"false": [
													"领悟点数不足。"
												]
											}
										],
										"no": []
									}
								],
								"false": [
									{
										"type": "switch",
										"condition": "flag:liulilingguo",
										"caseList": [
											{
												"case": "0",
												"action": [
													"未获得该领悟。",
													{
														"type": "comment",
														"text": "当判别值是值的场合执行此事件"
													}
												]
											},
											{
												"case": "1",
												"action": [
													{
														"type": "confirm",
														"default": true,
														"text": "确认要超越当前领悟吗？",
														"yes": [
															{
																"type": "if",
																"condition": "(status:money>=Math.pow(2,flag:liulilingguo)*2500)",
																"true": [
																	{
																		"type": "setValue",
																		"name": "status:money",
																		"operator": "-=",
																		"value": "Math.pow(2,flag:liulilingguo)*2500"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I843",
																		"operator": "+=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I842",
																		"operator": "-=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "flag:liulilingguo",
																		"operator": "+=",
																		"value": "1"
																	},
																	"超越成功！"
																],
																"false": [
																	"领悟点数不足。"
																]
															}
														],
														"no": []
													}
												]
											},
											{
												"case": "2",
												"action": [
													{
														"type": "confirm",
														"default": true,
														"text": "确认要超越当前领悟吗？",
														"yes": [
															{
																"type": "if",
																"condition": "(status:money>=Math.pow(2,flag:liulilingguo)*2500)",
																"true": [
																	{
																		"type": "setValue",
																		"name": "status:money",
																		"operator": "-=",
																		"value": "Math.pow(2,flag:liulilingguo)*2500"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I844",
																		"operator": "+=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I843",
																		"operator": "-=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "flag:liulilingguo",
																		"operator": "+=",
																		"value": "1"
																	},
																	"超越成功！"
																],
																"false": [
																	"领悟点数不足。"
																]
															}
														],
														"no": []
													}
												]
											},
											{
												"case": "3",
												"action": [
													{
														"type": "confirm",
														"default": true,
														"text": "确认要超越当前领悟吗？",
														"yes": [
															{
																"type": "if",
																"condition": "(status:money>=Math.pow(2,flag:liulilingguo)*2500)",
																"true": [
																	{
																		"type": "setValue",
																		"name": "status:money",
																		"operator": "-=",
																		"value": "Math.pow(2,flag:liulilingguo)*2500"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I845",
																		"operator": "+=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I844",
																		"operator": "-=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "flag:liulilingguo",
																		"operator": "+=",
																		"value": "1"
																	},
																	"超越成功！"
																],
																"false": [
																	"领悟点数不足。"
																]
															}
														],
														"no": []
													}
												]
											},
											{
												"case": "4",
												"action": [
													{
														"type": "confirm",
														"default": true,
														"text": "确认要超越当前领悟吗？",
														"yes": [
															{
																"type": "if",
																"condition": "(status:money>=Math.pow(2,flag:liulilingguo)*2500)",
																"true": [
																	{
																		"type": "setValue",
																		"name": "status:money",
																		"operator": "-=",
																		"value": "Math.pow(2,flag:liulilingguo)*2500"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I846",
																		"operator": "+=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I845",
																		"operator": "-=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "flag:liulilingguo",
																		"operator": "+=",
																		"value": "1"
																	},
																	"超越成功！",
																	"该领悟至此达到最大等级！\n之后将不再显示在超越事件中。"
																],
																"false": [
																	"领悟点数不足。"
																]
															}
														],
														"no": []
													}
												]
											}
										]
									}
								]
							}
						]
					},
					{
						"text": "${Math.pow(2,flag:lihuo)*3500} 离火【当前为${flag:lihuo}次超越】",
						"icon": "I594",
						"color": [
							234,
							52,
							89,
							1
						],
						"condition": "flag:lihuo<5",
						"action": [
							{
								"type": "if",
								"condition": "(item:I594==1)",
								"true": [
									{
										"type": "confirm",
										"default": true,
										"text": "确认要超越当前领悟吗？",
										"yes": [
											{
												"type": "if",
												"condition": "(status:money>=Math.pow(2,flag:lihuo)*3500)",
												"true": [
													{
														"type": "setValue",
														"name": "status:money",
														"operator": "-=",
														"value": "Math.pow(2,flag:lihuo)*3500"
													},
													{
														"type": "setValue",
														"name": "item:I822",
														"operator": "+=",
														"value": "1"
													},
													{
														"type": "setValue",
														"name": "item:I594",
														"operator": "-=",
														"value": "1"
													},
													{
														"type": "setValue",
														"name": "flag:lihuo",
														"operator": "+=",
														"value": "1"
													},
													"超越成功！"
												],
												"false": [
													"领悟点数不足。"
												]
											}
										],
										"no": []
									}
								],
								"false": [
									{
										"type": "switch",
										"condition": "flag:lihuo",
										"caseList": [
											{
												"case": "0",
												"action": [
													"未获得该领悟。",
													{
														"type": "comment",
														"text": "当判别值是值的场合执行此事件"
													}
												]
											},
											{
												"case": "1",
												"action": [
													{
														"type": "confirm",
														"default": true,
														"text": "确认要超越当前领悟吗？",
														"yes": [
															{
																"type": "if",
																"condition": "(status:money>=Math.pow(2,flag:lihuo)*3500)",
																"true": [
																	{
																		"type": "setValue",
																		"name": "status:money",
																		"operator": "-=",
																		"value": "Math.pow(2,flag:lihuo)*3500"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I823",
																		"operator": "+=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I822",
																		"operator": "-=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "flag:lihuo",
																		"operator": "+=",
																		"value": "1"
																	},
																	"超越成功！"
																],
																"false": [
																	"领悟点数不足。"
																]
															}
														],
														"no": []
													}
												]
											},
											{
												"case": "2",
												"action": [
													{
														"type": "confirm",
														"default": true,
														"text": "确认要超越当前领悟吗？",
														"yes": [
															{
																"type": "if",
																"condition": "(status:money>=Math.pow(2,flag:lihuo)*3500)",
																"true": [
																	{
																		"type": "setValue",
																		"name": "status:money",
																		"operator": "-=",
																		"value": "Math.pow(2,flag:lihuo)*3500"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I824",
																		"operator": "+=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I823",
																		"operator": "-=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "flag:lihuo",
																		"operator": "+=",
																		"value": "1"
																	},
																	"超越成功！"
																],
																"false": [
																	"领悟点数不足。"
																]
															}
														],
														"no": []
													}
												]
											},
											{
												"case": "3",
												"action": [
													{
														"type": "confirm",
														"default": true,
														"text": "确认要超越当前领悟吗？",
														"yes": [
															{
																"type": "if",
																"condition": "(status:money>=Math.pow(2,flag:lihuo)*3500)",
																"true": [
																	{
																		"type": "setValue",
																		"name": "status:money",
																		"operator": "-=",
																		"value": "Math.pow(2,flag:lihuo)*3500"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I825",
																		"operator": "+=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I824",
																		"operator": "-=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "flag:lihuo",
																		"operator": "+=",
																		"value": "1"
																	},
																	"超越成功！"
																],
																"false": [
																	"领悟点数不足。"
																]
															}
														],
														"no": []
													}
												]
											},
											{
												"case": "4",
												"action": [
													{
														"type": "confirm",
														"default": true,
														"text": "确认要超越当前领悟吗？",
														"yes": [
															{
																"type": "if",
																"condition": "(status:money>=Math.pow(2,flag:lihuo)*3500)",
																"true": [
																	{
																		"type": "setValue",
																		"name": "status:money",
																		"operator": "-=",
																		"value": "Math.pow(2,flag:lihuo)*3500"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I826",
																		"operator": "+=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I825",
																		"operator": "-=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "flag:lihuo",
																		"operator": "+=",
																		"value": "1"
																	},
																	"超越成功！",
																	"该领悟至此达到最大等级！\n之后将不再显示在超越事件中。"
																],
																"false": [
																	"领悟点数不足。"
																]
															}
														],
														"no": []
													}
												]
											}
										]
									}
								]
							}
						]
					},
					{
						"text": "${Math.pow(2,flag:xueyuleibao)*3500} 唤雨雷暴【当前为${flag:xueyuleibao}次超越】",
						"icon": "I592",
						"color": [
							197,
							97,
							243,
							1
						],
						"condition": "flag:xueyuleibao<5",
						"action": [
							{
								"type": "if",
								"condition": "(item:I592==1)",
								"true": [
									{
										"type": "confirm",
										"default": true,
										"text": "确认要超越当前领悟吗？",
										"yes": [
											{
												"type": "if",
												"condition": "(status:money>=Math.pow(2,flag:xueyuleibao)*3500)",
												"true": [
													{
														"type": "setValue",
														"name": "status:money",
														"operator": "-=",
														"value": "Math.pow(2,flag:xueyuleibao)*3500"
													},
													{
														"type": "setValue",
														"name": "item:I847",
														"operator": "+=",
														"value": "1"
													},
													{
														"type": "setValue",
														"name": "item:I592",
														"operator": "-=",
														"value": "1"
													},
													{
														"type": "setValue",
														"name": "flag:xueyuleibao",
														"operator": "+=",
														"value": "1"
													},
													"超越成功！"
												],
												"false": [
													"领悟点数不足。"
												]
											}
										],
										"no": []
									}
								],
								"false": [
									{
										"type": "switch",
										"condition": "flag:xueyuleibao",
										"caseList": [
											{
												"case": "0",
												"action": [
													"未获得该领悟。",
													{
														"type": "comment",
														"text": "当判别值是值的场合执行此事件"
													}
												]
											},
											{
												"case": "1",
												"action": [
													{
														"type": "confirm",
														"default": true,
														"text": "确认要超越当前领悟吗？",
														"yes": [
															{
																"type": "if",
																"condition": "(status:money>=Math.pow(2,flag:xueyuleibao)*3500)",
																"true": [
																	{
																		"type": "setValue",
																		"name": "status:money",
																		"operator": "-=",
																		"value": "Math.pow(2,flag:xueyuleibao)*3500"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I848",
																		"operator": "+=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I847",
																		"operator": "-=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "flag:xueyuleibao",
																		"operator": "+=",
																		"value": "1"
																	},
																	"超越成功！"
																],
																"false": [
																	"领悟点数不足。"
																]
															}
														],
														"no": []
													}
												]
											},
											{
												"case": "2",
												"action": [
													{
														"type": "confirm",
														"default": true,
														"text": "确认要超越当前领悟吗？",
														"yes": [
															{
																"type": "if",
																"condition": "(status:money>=Math.pow(2,flag:xueyuleibao)*3500)",
																"true": [
																	{
																		"type": "setValue",
																		"name": "status:money",
																		"operator": "-=",
																		"value": "Math.pow(2,flag:xueyuleibao)*3500"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I849",
																		"operator": "+=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I848",
																		"operator": "-=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "flag:xueyuleibao",
																		"operator": "+=",
																		"value": "1"
																	},
																	"超越成功！"
																],
																"false": [
																	"领悟点数不足。"
																]
															}
														],
														"no": []
													}
												]
											},
											{
												"case": "3",
												"action": [
													{
														"type": "confirm",
														"default": true,
														"text": "确认要超越当前领悟吗？",
														"yes": [
															{
																"type": "if",
																"condition": "(status:money>=Math.pow(2,flag:xueyuleibao)*3500)",
																"true": [
																	{
																		"type": "setValue",
																		"name": "status:money",
																		"operator": "-=",
																		"value": "Math.pow(2,flag:xueyuleibao)*3500"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I850",
																		"operator": "+=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I849",
																		"operator": "-=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "flag:xueyuleibao",
																		"operator": "+=",
																		"value": "1"
																	},
																	"超越成功！"
																],
																"false": [
																	"领悟点数不足。"
																]
															}
														],
														"no": []
													}
												]
											},
											{
												"case": "4",
												"action": [
													{
														"type": "confirm",
														"default": true,
														"text": "确认要超越当前领悟吗？",
														"yes": [
															{
																"type": "if",
																"condition": "(status:money>=Math.pow(2,flag:xueyuleibao)*3500)",
																"true": [
																	{
																		"type": "setValue",
																		"name": "status:money",
																		"operator": "-=",
																		"value": "Math.pow(2,flag:xueyuleibao)*3500"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I851",
																		"operator": "+=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "item:I850",
																		"operator": "-=",
																		"value": "1"
																	},
																	{
																		"type": "setValue",
																		"name": "flag:xueyuleibao",
																		"operator": "+=",
																		"value": "1"
																	},
																	"超越成功！",
																	"该领悟至此达到最大等级！\n之后将不再显示在超越事件中。"
																],
																"false": [
																	"领悟点数不足。"
																]
															}
														],
														"no": []
													}
												]
											}
										]
									}
								]
							}
						]
					},
					{
						"text": "离去…",
						"condition": "EvalString_default",
						"action": []
					}
				]
			}
		],
		"反物质潮汐": [
			{
				"type": "choices",
				"text": "   当前为第一无限次数里程碑。你进行了\r[orange] ${flag:inft} 次无限\r。",
				"choices": [
					{
						"text": "1  反物质、正物质潮汐消耗减为初始一半",
						"icon": "I913",
						"color": [
							241,
							222,
							121,
							1
						],
						"need": "flag:inft>=1",
						"condition": "flag:wx1==0",
						"action": [
							{
								"type": "comment",
								"text": "新版商店中需要手动扣减金币和增加访问次数"
							},
							{
								"type": "setValue",
								"name": "flag:cost1",
								"operator": "+=",
								"value": "1"
							},
							{
								"type": "setValue",
								"name": "flag:wx1",
								"value": "1"
							},
							{
								"type": "insert",
								"name": "反物质潮汐"
							}
						]
					},
					{
						"text": "1  每次重置后，反物质基数由10变为3000",
						"icon": "I913",
						"color": [
							241,
							222,
							121,
							1
						],
						"need": "flag:inft>=1",
						"condition": "flag:wx2==0",
						"action": [
							{
								"type": "comment",
								"text": "新版商店中需要手动扣减金币和增加访问次数"
							},
							{
								"type": "setValue",
								"name": "status:money",
								"value": "3000"
							},
							{
								"type": "setValue",
								"name": "flag:antix",
								"operator": "+=",
								"value": "2990"
							},
							{
								"type": "setValue",
								"name": "flag:wx2",
								"value": "1"
							},
							{
								"type": "insert",
								"name": "反物质潮汐"
							}
						]
					},
					{
						"text": "2  大坍缩后，正物质基数由0变为30000",
						"icon": "I913",
						"color": [
							241,
							222,
							121,
							1
						],
						"need": "flag:inft>=2",
						"condition": "flag:wx3==0",
						"action": [
							{
								"type": "comment",
								"text": "新版商店中需要手动扣减金币和增加访问次数"
							},
							{
								"type": "setValue",
								"name": "status:exp",
								"value": "30000"
							},
							{
								"type": "setValue",
								"name": "flag:zex",
								"value": "30000"
							},
							{
								"type": "setValue",
								"name": "flag:wx3",
								"value": "1"
							},
							{
								"type": "insert",
								"name": "反物质潮汐"
							}
						]
					},
					{
						"text": "2  每次重置后，能力基数变为3000/30/30",
						"icon": "I913",
						"color": [
							241,
							222,
							121,
							1
						],
						"need": "flag:inft>=2",
						"condition": "flag:wx4==0",
						"action": [
							{
								"type": "comment",
								"text": "新版商店中需要手动扣减金币和增加访问次数"
							},
							{
								"type": "setValue",
								"name": "status:hp",
								"operator": "+=",
								"value": "2900"
							},
							{
								"type": "setValue",
								"name": "status:atk",
								"operator": "+=",
								"value": "29"
							},
							{
								"type": "setValue",
								"name": "status:def",
								"operator": "+=",
								"value": "30"
							},
							{
								"type": "setValue",
								"name": "flag:hpex",
								"operator": "+=",
								"value": "2900"
							},
							{
								"type": "setValue",
								"name": "flag:aex",
								"operator": "+=",
								"value": "29"
							},
							{
								"type": "setValue",
								"name": "flag:dex",
								"operator": "+=",
								"value": "30"
							},
							{
								"type": "setValue",
								"name": "flag:wx4",
								"value": "1"
							},
							{
								"type": "insert",
								"name": "反物质潮汐"
							}
						]
					},
					{
						"text": "3  额外获得3点无限点数",
						"icon": "I913",
						"color": [
							241,
							222,
							121,
							1
						],
						"need": "flag:inft>=3",
						"condition": "flag:wx5==0",
						"action": [
							{
								"type": "comment",
								"text": "新版商店中需要手动扣减金币和增加访问次数"
							},
							{
								"type": "setValue",
								"name": "flag:ip",
								"operator": "+=",
								"value": "3"
							},
							{
								"type": "setValue",
								"name": "flag:wx5",
								"value": "1"
							},
							{
								"type": "insert",
								"name": "反物质潮汐"
							}
						]
					},
					{
						"text": "4  无限开始时，自动获取第一无限世界所有星系",
						"icon": "I913",
						"color": [
							241,
							222,
							121,
							1
						],
						"need": "flag:inft>=4",
						"condition": "flag:wx7==0",
						"action": [
							{
								"type": "comment",
								"text": "新版商店中需要手动扣减金币和增加访问次数"
							},
							{
								"type": "setValue",
								"name": "flag:ix1",
								"value": "1"
							},
							{
								"type": "if",
								"condition": "(flag:w1<20)",
								"true": [
									{
										"type": "setValue",
										"name": "flag:w1_",
										"value": "20-flag:w1"
									},
									{
										"type": "setValue",
										"name": "flag:w1",
										"operator": "+=",
										"value": "flag:w1_"
									},
									{
										"type": "setValue",
										"name": "item:I848",
										"operator": "+=",
										"value": "flag:w1_"
									}
								],
								"false": []
							},
							{
								"type": "setValue",
								"name": "flag:wx7",
								"value": "1"
							},
							{
								"type": "insert",
								"name": "反物质潮汐"
							}
						]
					},
					{
						"text": "6  前三个无限世界在无限开始就已解锁",
						"icon": "I913",
						"color": [
							241,
							222,
							121,
							1
						],
						"need": "flag:inft>=6",
						"condition": "flag:wx6==0",
						"action": [
							{
								"type": "comment",
								"text": "新版商店中需要手动扣减金币和增加访问次数"
							},
							{
								"type": "setValue",
								"name": "flag:i1",
								"value": "1"
							},
							{
								"type": "setValue",
								"name": "flag:i2",
								"value": "1"
							},
							{
								"type": "setValue",
								"name": "flag:i3",
								"value": "1"
							},
							{
								"type": "setValue",
								"name": "flag:jiesuo3",
								"value": "1"
							},
							{
								"type": "setValue",
								"name": "flag:wx6",
								"value": "1"
							},
							{
								"type": "insert",
								"name": "反物质潮汐"
							}
						]
					},
					{
						"text": "8  反物质、正物质潮汐消耗减为初始1/10",
						"icon": "I913",
						"color": [
							241,
							222,
							121,
							1
						],
						"need": "flag:inft>=8",
						"condition": "flag:wx10==0",
						"action": [
							{
								"type": "comment",
								"text": "新版商店中需要手动扣减金币和增加访问次数"
							},
							{
								"type": "setValue",
								"name": "flag:cost1",
								"operator": "+=",
								"value": "8"
							},
							{
								"type": "setValue",
								"name": "flag:wx10",
								"value": "1"
							},
							{
								"type": "insert",
								"name": "反物质潮汐"
							}
						]
					},
					{
						"text": "10  无限图腾",
						"icon": "I913",
						"color": [
							241,
							222,
							121,
							1
						],
						"need": "flag:inft>=10",
						"condition": "flag:wx9==0",
						"action": [
							{
								"type": "comment",
								"text": "新版商店中需要手动扣减金币和增加访问次数"
							},
							{
								"type": "animate",
								"name": "magic",
								"loc": "hero"
							},
							{
								"type": "setValue",
								"name": "item:I738",
								"value": "1"
							},
							{
								"type": "setValue",
								"name": "flag:wx9",
								"value": "1"
							},
							"\b[up,9,8]这就是……\r[gold]无限图腾\r吗。\n\n我……拿到了。",
							"\b[up,9,8]但是……\n诶。和想的不一样。\n看上去就好一般……",
							{
								"type": "setBlock",
								"number": "N884",
								"loc": [
									[
										9,
										6
									]
								],
								"floorId": "infUN2"
							},
							{
								"type": "changePos",
								"direction": "up"
							},
							{
								"type": "animate",
								"name": "jingya",
								"loc": [
									9,
									6
								]
							},
							"\t[夕儿]\b[up,9,6]呀，无限图腾，\n这么快就？！",
							"\t[夕儿]\b[up,9,6]啊，比想象中还要夸张的速度……\n快，快去上面的晋升室。",
							"\t[夕儿]\b[up,9,6]我和零的本体已经传送过来了！\n这，这种情况。\n啊，不行了，让我缓缓……",
							"\b[up,9,8]……诶诶诶？",
							{
								"type": "sleep",
								"time": 500
							},
							"\b[up,9,8]好像不讲话了，\n是把意识转移走了吗？"
						]
					},
					{
						"text": "离开",
						"color": [
							255,
							255,
							255,
							1
						],
						"action": []
					}
				]
			}
		],
		"反物质潮汐2": [
			{
				"type": "comment",
				"text": "大 坍 缩 ！ ！ ！"
			},
			{
				"type": "comment",
				"text": "重置属性"
			},
			{
				"type": "setValue",
				"name": "status:hp",
				"value": "100+flag:hpex"
			},
			{
				"type": "setValue",
				"name": "status:atk",
				"value": "1+flag:aex"
			},
			{
				"type": "setValue",
				"name": "status:def",
				"value": "0+flag:dex"
			},
			{
				"type": "setValue",
				"name": "status:mdef",
				"value": "0+flag:mdex"
			},
			{
				"type": "if",
				"condition": "(flag:inft8>=1)",
				"true": [],
				"false": [
					{
						"type": "setValue",
						"name": "status:money",
						"value": "10+flag:antix"
					}
				]
			},
			{
				"type": "if",
				"condition": "(flag:zwzbl>0)",
				"true": [
					{
						"type": "setValue",
						"name": "status:exp",
						"operator": "/=",
						"value": "flag:zwzbl"
					},
					{
						"type": "setValue",
						"name": "status:exp",
						"operator": "+=",
						"value": "flag:zex"
					}
				],
				"false": [
					{
						"type": "setValue",
						"name": "status:exp",
						"value": "0+flag:zex"
					}
				]
			},
			{
				"type": "setValue",
				"name": "item:I729",
				"value": "0"
			},
			{
				"type": "setValue",
				"name": "flag:hp",
				"value": "0"
			},
			{
				"type": "setValue",
				"name": "flag:atk",
				"value": "0"
			},
			{
				"type": "setValue",
				"name": "flag:def",
				"value": "0"
			},
			{
				"type": "setValue",
				"name": "flag:mdef",
				"value": "0"
			},
			{
				"type": "if",
				"condition": "(flag:jiesuo3==1)",
				"true": [
					{
						"type": "setValue",
						"name": "flag:i1",
						"value": "1"
					},
					{
						"type": "setValue",
						"name": "flag:i2",
						"value": "1"
					},
					{
						"type": "setValue",
						"name": "flag:i3",
						"value": "1"
					}
				],
				"false": [
					{
						"type": "setValue",
						"name": "flag:i1",
						"value": "0"
					},
					{
						"type": "setValue",
						"name": "flag:i2",
						"value": "0"
					},
					{
						"type": "setValue",
						"name": "flag:i3",
						"value": "0"
					}
				]
			},
			{
				"type": "setValue",
				"name": "flag:i4",
				"value": "0"
			},
			{
				"type": "setValue",
				"name": "flag:i5",
				"value": "0"
			},
			{
				"type": "setValue",
				"name": "flag:i6",
				"value": "0"
			},
			{
				"type": "setValue",
				"name": "flag:i7",
				"value": "0"
			},
			{
				"type": "setValue",
				"name": "flag:i8",
				"value": "0"
			},
			{
				"type": "setValue",
				"name": "flag:i9",
				"value": "0"
			},
			{
				"type": "setValue",
				"name": "flag:i10",
				"value": "0"
			},
			{
				"type": "if",
				"condition": "(flag:inft>=1)",
				"true": [
					{
						"type": "setValue",
						"name": "item:I890",
						"operator": "+=",
						"value": "item:I848"
					},
					{
						"type": "setValue",
						"name": "flag:xxnumber",
						"value": "item:I848"
					}
				],
				"false": []
			},
			{
				"type": "setValue",
				"name": "item:I848",
				"value": "0+flag:xxex"
			},
			{
				"type": "if",
				"condition": "(flag:ix3!==0)",
				"true": [
					{
						"type": "setValue",
						"name": "item:I848",
						"value": "90+flag:xxex"
					},
					{
						"type": "setValue",
						"name": "flag:w1",
						"value": "20"
					},
					{
						"type": "setValue",
						"name": "flag:w2",
						"value": "30"
					},
					{
						"type": "setValue",
						"name": "flag:w3",
						"value": "40"
					}
				],
				"false": [
					{
						"type": "if",
						"condition": "(flag:ix1!==0)",
						"true": [
							{
								"type": "setValue",
								"name": "item:I848",
								"value": "20+flag:xxex"
							},
							{
								"type": "setValue",
								"name": "flag:w1",
								"value": "20"
							},
							{
								"type": "setValue",
								"name": "flag:w2",
								"value": "0"
							},
							{
								"type": "setValue",
								"name": "flag:w3",
								"value": "0"
							}
						],
						"false": [
							{
								"type": "setValue",
								"name": "flag:w1",
								"value": "0"
							},
							{
								"type": "setValue",
								"name": "flag:w2",
								"value": "0"
							},
							{
								"type": "setValue",
								"name": "flag:w3",
								"value": "0"
							}
						]
					},
					{
						"type": "setValue",
						"name": "flag:w4",
						"value": "0"
					},
					{
						"type": "setValue",
						"name": "flag:w5",
						"value": "0"
					},
					{
						"type": "setValue",
						"name": "flag:w6",
						"value": "0"
					},
					{
						"type": "setValue",
						"name": "item:yellowKey",
						"value": "0"
					},
					{
						"type": "setValue",
						"name": "item:blueKey",
						"value": "0"
					},
					{
						"type": "setValue",
						"name": "item:redKey",
						"value": "0"
					},
					{
						"type": "setValue",
						"name": "item:pickaxe",
						"value": "0"
					},
					{
						"type": "setValue",
						"name": "item:bomb",
						"value": "0"
					},
					{
						"type": "setValue",
						"name": "item:centerFly",
						"value": "0"
					},
					{
						"type": "setValue",
						"name": "item:jumpShoes",
						"value": "0"
					},
					{
						"type": "setValue",
						"name": "flag:wdts",
						"value": "0"
					},
					{
						"type": "setValue",
						"name": "flag:anti",
						"value": "0"
					},
					{
						"type": "setValue",
						"name": "flag:z101",
						"value": "0"
					},
					{
						"type": "setValue",
						"name": "flag:z102",
						"value": "0"
					},
					{
						"type": "setValue",
						"name": "flag:z103",
						"value": "0"
					},
					{
						"type": "setValue",
						"name": "flag:z104",
						"value": "0"
					},
					{
						"type": "comment",
						"text": "重置增益"
					},
					{
						"type": "setValue",
						"name": "item:coin",
						"value": "0"
					},
					{
						"type": "if",
						"condition": "(flag:norel1===0)",
						"true": [
							{
								"type": "setValue",
								"name": "item:I595",
								"value": "0"
							}
						]
					},
					{
						"type": "setValue",
						"name": "item:I731",
						"value": "0"
					},
					{
						"type": "setValue",
						"name": "item:I605",
						"value": "0"
					},
					{
						"type": "setValue",
						"name": "item:I607",
						"value": "0"
					},
					{
						"type": "setValue",
						"name": "item:I606",
						"value": "0"
					},
					{
						"type": "setValue",
						"name": "item:I608",
						"value": "0"
					},
					{
						"type": "setValue",
						"name": "item:I734",
						"value": "0"
					},
					{
						"type": "setValue",
						"name": "item:I730",
						"value": "0"
					},
					{
						"type": "setValue",
						"name": "flag:exgem",
						"value": "0"
					},
					{
						"type": "setValue",
						"name": "flag:un1",
						"value": "1"
					},
					{
						"type": "setValue",
						"name": "flag:fwz2",
						"value": "0"
					},
					{
						"type": "comment",
						"text": "重置星系里程碑"
					},
					{
						"type": "switch",
						"condition": "flag:lcbstart",
						"caseList": [
							{
								"case": "0",
								"action": [
									{
										"type": "setValue",
										"name": "flag:lcb",
										"value": "0"
									}
								]
							},
							{
								"case": "3",
								"action": [
									{
										"type": "setValue",
										"name": "flag:lcb",
										"value": "3"
									}
								]
							},
							{
								"case": "5",
								"action": [
									{
										"type": "setValue",
										"name": "flag:lcb",
										"value": "5"
									}
								]
							}
						]
					},
					{
						"type": "setValue",
						"name": "flag:l1",
						"value": "0"
					},
					{
						"type": "setValue",
						"name": "flag:l2",
						"value": "0"
					},
					{
						"type": "setValue",
						"name": "flag:l3",
						"value": "0"
					},
					{
						"type": "setValue",
						"name": "flag:l4",
						"value": "0"
					},
					{
						"type": "setValue",
						"name": "flag:l5",
						"value": "0"
					},
					{
						"type": "setValue",
						"name": "flag:l6",
						"value": "0"
					},
					{
						"type": "setValue",
						"name": "flag:l7",
						"value": "0"
					},
					{
						"type": "setValue",
						"name": "flag:l8",
						"value": "0"
					},
					{
						"type": "setValue",
						"name": "flag:l9",
						"value": "0"
					},
					{
						"type": "setValue",
						"name": "flag:l10",
						"value": "0"
					},
					{
						"type": "comment",
						"text": "重置正物质潮汐"
					},
					{
						"type": "setValue",
						"name": "flag:zwz",
						"value": "0"
					},
					{
						"type": "setValue",
						"name": "flag:zh1",
						"value": "1"
					},
					{
						"type": "setValue",
						"name": "flag:zh2",
						"value": "1"
					},
					{
						"type": "setValue",
						"name": "flag:zh3",
						"value": "1"
					},
					{
						"type": "setValue",
						"name": "flag:zh4",
						"value": "1"
					},
					{
						"type": "setValue",
						"name": "flag:zh5",
						"value": "1"
					},
					{
						"type": "setValue",
						"name": "flag:zh6",
						"value": "1"
					},
					{
						"type": "setValue",
						"name": "flag:zh7",
						"value": "1"
					},
					{
						"type": "setValue",
						"name": "flag:zh8",
						"value": "1"
					},
					{
						"type": "comment",
						"text": "重置反物质潮汐"
					},
					{
						"type": "setValue",
						"name": "flag:sh1",
						"value": "1"
					},
					{
						"type": "setValue",
						"name": "flag:sh2",
						"value": "1"
					},
					{
						"type": "setValue",
						"name": "flag:sh3",
						"value": "1"
					},
					{
						"type": "setValue",
						"name": "flag:sh4",
						"value": "1"
					},
					{
						"type": "setValue",
						"name": "flag:sh5",
						"value": "1"
					},
					{
						"type": "setValue",
						"name": "flag:sh6",
						"value": "1"
					},
					{
						"type": "setValue",
						"name": "flag:sh7",
						"value": "1"
					},
					{
						"type": "setValue",
						"name": "flag:sh8",
						"value": "1"
					},
					{
						"type": "setValue",
						"name": "flag:sh9",
						"value": "1"
					},
					{
						"type": "setValue",
						"name": "flag:sh10",
						"value": "1"
					},
					{
						"type": "setValue",
						"name": "flag:sh11",
						"value": "1"
					}
				]
			},
			{
				"type": "setValue",
				"name": "flag:inft",
				"operator": "+=",
				"value": "1+flag:cr23+flag:cr33"
			},
			{
				"type": "if",
				"condition": "(flag:inf8===1)",
				"true": [
					{
						"type": "setValue",
						"name": "flag:gain",
						"value": "Math.floor((status:money/9223372036854775807)**0.1)"
					},
					"反物质达到无限。\n宇宙在过多反物质的相互作用力下崩溃了。\n游戏结束，你的分数为\r[orange]9223372036854775807\r。",
					"当前可获得的无限点数计算公式：\n\r[gold]无限点数=（反物质/9.22e18）^0.1\r。",
					"本次游戏你得到了\n\r[orange] ${flag:gain}  无限点数\r\n\r[orange] ${1+flag:cr23+flag:cr33}  无限次数\r\n反物质宇宙中的所有加成归零。",
					{
						"type": "setValue",
						"name": "flag:ip",
						"operator": "+=",
						"value": "flag:gain"
					},
					{
						"type": "setValue",
						"name": "flag:ipt",
						"operator": "+=",
						"value": "flag:gain"
					},
					{
						"type": "setValue",
						"name": "status:money",
						"value": "10+flag:antix"
					},
					"本次储存了\r[gold]${flag:xxnumber}个\r星系，\n每个储存的星系将为你提供\r[lime]0.1%\r的三围属性。\n它是与能力加成叠乘的。",
					{
						"type": "changeFloor",
						"floorId": "InfUN",
						"loc": [
							6,
							12
						],
						"direction": "up"
					},
					{
						"type": "setCurtain",
						"time": 1500
					}
				],
				"false": [
					{
						"type": "if",
						"condition": "(flag:inft>1)",
						"true": [
							"反物质达到无限。\n宇宙在过多反物质的相互作用力下崩溃了。\n游戏结束，你的分数为\r[orange]9223372036854775807\r。",
							"当前可获得的无限点数计算公式：\n\r[gold]无限点数=当前无限次数\r。",
							"本次游戏你得到了\n\r[orange] ${flag:inft}  无限点数\r\n\r[orange] ${1+flag:cr23+flag:cr33}  无限次数\r\n反物质宇宙中的所有加成归零。",
							{
								"type": "if",
								"condition": "(flag:inft===2)",
								"true": [
									"从下次无限开始，\n怪物的能力将随无限次数增长，\n增长幅度遵循\r[yellow]一定的公式\r。",
									"当无限次数＜5时，怪物三围*\r[aqua]1+（无限次数*16%）\r。\n当5≤无限次数＜10时，怪物三围*\r[aqua]1+（无限次数*25%）\r。\n当无限次数≥10时，怪物三围*\r[aqua]1+（无限次数*36%）\r。",
									"你无需过于担心这一点，\n角色的成长毫无疑问是\r[lime]更快\r的。\n你每次\r[gold]无限\r所用的时间会越来越短。"
								],
								"false": []
							},
							{
								"type": "if",
								"condition": "(flag:inft===5)",
								"true": [
									"你的无限次数达到了\r[gold]5次\r。\n\r[#66CCFF]零\r的商店里解锁了两项新的内容。\n（不受正物质商店价格降低影响）"
								],
								"false": []
							},
							{
								"type": "setValue",
								"name": "flag:ip",
								"operator": "+=",
								"value": "flag:inft"
							},
							{
								"type": "setValue",
								"name": "flag:ipt",
								"operator": "+=",
								"value": "1"
							},
							"本次储存了\r[gold]${flag:xxnumber}个\r星系，\n每个储存的星系将为你提供\r[lime]0.1%\r的三围属性。",
							{
								"type": "switch",
								"condition": "flag:startshop",
								"caseList": [
									{
										"case": "0",
										"action": [
											{
												"type": "disableShop",
												"id": "IS2"
											},
											{
												"type": "disableShop",
												"id": "IS1"
											},
											{
												"type": "openShop",
												"id": "IS"
											}
										]
									},
									{
										"case": "2",
										"action": [
											{
												"type": "setValue",
												"name": "item:I606",
												"operator": "+=",
												"value": "1"
											},
											{
												"type": "setValue",
												"name": "item:I608",
												"operator": "+=",
												"value": "1"
											},
											{
												"type": "disableShop",
												"id": "IS2"
											},
											{
												"type": "openShop",
												"id": "IS1"
											},
											{
												"type": "disableShop",
												"id": "IS"
											}
										]
									}
								]
							},
							{
								"type": "changeFloor",
								"floorId": "InfUN",
								"loc": [
									6,
									12
								],
								"direction": "up"
							},
							{
								"type": "setCurtain",
								"time": 1500
							}
						],
						"false": [
							{
								"type": "insert",
								"name": "反物质潮汐3"
							}
						]
					}
				]
			}
		],
		"反物质潮汐3": [
			{
				"type": "comment",
				"text": "无限者加冕！"
			},
			{
				"type": "pauseBgm"
			},
			"反物质达到无限。\n宇宙在过多反物质的相互作用力下崩溃了。\n游戏结束，你的分数为\r[orange]9223372036854775807\r。",
			"当前可获得的无限点数计算公式：\n\r[gold]无限点数=当前无限次数\r。",
			"本次游戏你得到了\n\r[orange] 1  无限点数\r\n\r[orange] 1  无限次数\r\n反物质宇宙中的所有加成归零。",
			{
				"type": "setValue",
				"name": "flag:ip",
				"operator": "+=",
				"value": "1"
			},
			{
				"type": "setValue",
				"name": "flag:ipt",
				"operator": "+=",
				"value": "1"
			},
			{
				"type": "setValue",
				"name": "flag:zwzzh",
				"value": "1"
			},
			{
				"type": "setValue",
				"name": "flag:halfinf",
				"value": "922337203685477"
			},
			{
				"type": "setValue",
				"name": "flag:halfib",
				"value": "0.64"
			},
			{
				"type": "setValue",
				"name": "item:pack",
				"value": "1"
			},
			{
				"type": "setValue",
				"name": "flag:cost1",
				"value": "1"
			},
			{
				"type": "setValue",
				"name": "flag:un2",
				"value": "1"
			},
			"首次无限奖励：\n你的反物质潮汐\r[gold]已被优化\r，\n宝石血瓶的量得到\r[yellow]大幅度提升\r。\n同时为了方便购买，初始价格也\r[lime]上升\r了。",
			"你的视野变得更为开阔。\n从此，二阶及之后的正、反物质潮汐，\n将由传统的计数法变为\r[yellow]科学计数法\r显示。",
			"你得到了技能\r[aqua][星系存储]\r。\n从下一次无限开始，你获得的星系将被储存起来。\n每个储存的星系将为你提供\r[lime]0.1%\r的三围属性。\n它是与能力加成叠乘的。",
			{
				"type": "disableShop",
				"id": "S"
			},
			{
				"type": "disableShop",
				"id": "S1"
			},
			{
				"type": "openShop",
				"id": "IS"
			},
			{
				"type": "sleep",
				"time": 1000
			},
			"……\n\n……",
			"当她意识到自己首次穿过反物质宇宙那层边界时，\n映照在视网膜内的景象已超越了任何语言所能表述的极限。",
			"如果一定要尝试将其描绘出来——",
			"\r[orange]宏伟到仿佛无穷无尽没有边际的空间，\n随处撒落着无数闪烁的光点。\r",
			"\r[orange]亮时像爆发的超新星。\n暗时像近在咫尺的灯火。\r",
			"\r[orange]没有明确的上下左右，一切都处于流动与变化之中。\n因填充空间的，除了暗物质与暗能量，便是浓稠的反物质粒子团。\r",
			"\r[orange]无限的反物质在未知力量的驱使下，不断聚合与分离，整个空间仿佛是活着的。\n它在呼吸。每一次呼吸都孕育着无限的可能性。\r",
			{
				"type": "sleep",
				"time": 1000
			},
			{
				"type": "changeFloor",
				"floorId": "InfUN",
				"loc": [
					6,
					12
				],
				"direction": "up"
			}
		],
		"反物质潮汐4": [
			{
				"type": "comment",
				"text": "infs：无限商店"
			},
			{
				"type": "while",
				"condition": "true",
				"data": [
					{
						"type": "choices",
						"text": "  你拥有\r[orange] ${flag:ip} 无限点数\r。\n  进行了\r[orange] ${flag:inft} 次无限\r。\n  消耗无限点数获取升级，\n  购买所有项后，自动抵达下一阶商店。",
						"choices": [
							{
								"text": "1  本次无限宝石效力+25%（剩余${2-flag:infs1}次）",
								"icon": "I913",
								"color": [
									241,
									222,
									121,
									1
								],
								"need": "flag:ip>=1",
								"condition": "flag:infs1<=1",
								"action": [
									{
										"type": "setValue",
										"name": "flag:infs1",
										"operator": "+=",
										"value": "1"
									},
									{
										"type": "setValue",
										"name": "item:I606",
										"operator": "+=",
										"value": "0.25"
									},
									{
										"type": "setValue",
										"name": "flag:ip",
										"operator": "-=",
										"value": "1"
									}
								]
							},
							{
								"text": "1  本次无限血瓶效力+36%（剩余${2-flag:infs2}次）",
								"icon": "I913",
								"color": [
									241,
									222,
									121,
									1
								],
								"need": "flag:ip>=1",
								"condition": "flag:infs2<=1",
								"action": [
									{
										"type": "setValue",
										"name": "flag:infs2",
										"operator": "+=",
										"value": "1"
									},
									{
										"type": "setValue",
										"name": "item:I608",
										"operator": "+=",
										"value": "0.36"
									},
									{
										"type": "setValue",
										"name": "flag:ip",
										"operator": "-=",
										"value": "1"
									}
								]
							},
							{
								"text": "1  杀怪反物质*(1+维度提升)^1.75",
								"icon": "I913",
								"color": [
									241,
									222,
									121,
									1
								],
								"need": "flag:ip>=1",
								"condition": "flag:infs3==0",
								"action": [
									{
										"type": "setValue",
										"name": "flag:infs3",
										"value": "1"
									},
									{
										"type": "setValue",
										"name": "item:I733",
										"value": "1"
									},
									{
										"type": "setValue",
										"name": "flag:ip",
										"operator": "-=",
										"value": "1"
									}
								]
							},
							{
								"text": "2  无限开始时，得到10个额外的星系（剩余${2-flag:infs4}次）",
								"icon": "I913",
								"color": [
									241,
									222,
									121,
									1
								],
								"need": "flag:ip>=2",
								"condition": "flag:infs4<=1",
								"action": [
									{
										"type": "setValue",
										"name": "item:I848",
										"operator": "+=",
										"value": "10"
									},
									{
										"type": "setValue",
										"name": "flag:infs4",
										"operator": "+=",
										"value": "1"
									},
									{
										"type": "setValue",
										"name": "flag:xxex",
										"operator": "+=",
										"value": "10"
									},
									{
										"type": "setValue",
										"name": "flag:ip",
										"operator": "-=",
										"value": "2"
									}
								]
							},
							{
								"text": "2  获得1无限次数（剩余${2-flag:infs5}次）",
								"icon": "I913",
								"color": [
									241,
									222,
									121,
									1
								],
								"need": "flag:ip>=2",
								"condition": "flag:infs5<=1",
								"action": [
									{
										"type": "setValue",
										"name": "flag:infs5",
										"operator": "+=",
										"value": "1"
									},
									{
										"type": "setValue",
										"name": "flag:inft",
										"operator": "+=",
										"value": "1"
									},
									{
										"type": "setValue",
										"name": "flag:ip",
										"operator": "-=",
										"value": "2"
									},
									{
										"type": "if",
										"condition": "(flag:inft==5)",
										"true": [
											"你的无限次数达到了\r[gold]5次\r。\n\r[#66CCFF]零\r的商店里解锁了两项新的内容。\n（不受正物质商店价格降低影响）"
										],
										"false": []
									}
								]
							},
							{
								"text": "3  杀怪反物质*无限次数倍",
								"icon": "I913",
								"color": [
									241,
									222,
									121,
									1
								],
								"need": "flag:ip>=3",
								"condition": "flag:infs6==0",
								"action": [
									{
										"type": "setValue",
										"name": "flag:infs6",
										"value": "1"
									},
									{
										"type": "setValue",
										"name": "flag:inftko",
										"value": "1"
									},
									{
										"type": "setValue",
										"name": "flag:ip",
										"operator": "-=",
										"value": "3"
									}
								]
							},
							{
								"text": "3  储存的星系增加200个",
								"icon": "I913",
								"color": [
									241,
									222,
									121,
									1
								],
								"need": "flag:ip>=3",
								"condition": "flag:infs7==0",
								"action": [
									{
										"type": "setValue",
										"name": "flag:infs7",
										"value": "1"
									},
									{
										"type": "setValue",
										"name": "item:I890",
										"operator": "+=",
										"value": "200"
									},
									{
										"type": "setValue",
										"name": "flag:ip",
										"operator": "-=",
										"value": "3"
									}
								]
							},
							{
								"text": "4  将你的无限点数翻倍，再扣除需求",
								"icon": "I913",
								"color": [
									241,
									222,
									121,
									1
								],
								"need": "flag:ip>=4",
								"condition": "flag:infs8==0",
								"action": [
									{
										"type": "setValue",
										"name": "flag:infs8",
										"value": "1"
									},
									{
										"type": "setValue",
										"name": "flag:ip",
										"operator": "*=",
										"value": "2"
									},
									{
										"type": "setValue",
										"name": "flag:ip",
										"operator": "-=",
										"value": "4"
									}
								]
							},
							{
								"text": "4  本次无限宝石、血瓶效力+60%",
								"icon": "I913",
								"color": [
									241,
									222,
									121,
									1
								],
								"need": "flag:ip>=4",
								"condition": "flag:infs9==0",
								"action": [
									{
										"type": "setValue",
										"name": "flag:infs9",
										"value": "1"
									},
									{
										"type": "setValue",
										"name": "item:I606",
										"operator": "+=",
										"value": "0.6"
									},
									{
										"type": "setValue",
										"name": "item:I608",
										"operator": "+=",
										"value": "0.6"
									},
									{
										"type": "setValue",
										"name": "flag:ip",
										"operator": "-=",
										"value": "4"
									}
								]
							},
							{
								"text": "退出",
								"action": [
									{
										"type": "break",
										"n": 1
									}
								]
							}
						]
					}
				]
			}
		],
		"反物质潮汐5": [
			{
				"type": "comment",
				"text": "infs：二阶无限商店"
			},
			{
				"type": "while",
				"condition": "true",
				"data": [
					{
						"type": "choices",
						"text": "  你拥有\r[orange] ${flag:ip} 无限点数\r。\n  进行了\r[orange] ${flag:inft} 次无限\r。\n  消耗无限点数获取升级，\n  购买所有项后，自动抵达下一阶商店。",
						"choices": [
							{
								"text": "5  本次无限反物质倍增+54%（剩余${3-flag:infs10}次）",
								"icon": "I913",
								"color": [
									241,
									222,
									121,
									1
								],
								"need": "flag:ip>=5",
								"condition": "flag:infs10<=2",
								"action": [
									{
										"type": "setValue",
										"name": "flag:infs10",
										"operator": "+=",
										"value": "1"
									},
									{
										"type": "setValue",
										"name": "flag:fwz2",
										"operator": "+=",
										"value": "0.54"
									},
									{
										"type": "setValue",
										"name": "flag:ip",
										"operator": "-=",
										"value": "5"
									}
								]
							},
							{
								"text": "8  整个无限宇宙怪属性倍增削弱1/16（叠乘无限内）",
								"icon": "I913",
								"color": [
									241,
									222,
									121,
									1
								],
								"need": "flag:ip>=8",
								"condition": "flag:infs11==0",
								"action": [
									{
										"type": "setValue",
										"name": "flag:infs11",
										"value": "1"
									},
									{
										"type": "setValue",
										"name": "flag:un2",
										"operator": "*=",
										"value": "0.9375"
									},
									{
										"type": "setValue",
										"name": "flag:ip",
										"operator": "-=",
										"value": "8"
									}
								]
							},
							{
								"text": "15  无限开始时，得到30个额外的星系（剩余${2-flag:infs13}次）",
								"icon": "I913",
								"color": [
									241,
									222,
									121,
									1
								],
								"need": "flag:ip>=15",
								"condition": "flag:infs13<=1",
								"action": [
									{
										"type": "setValue",
										"name": "item:I848",
										"operator": "+=",
										"value": "30"
									},
									{
										"type": "setValue",
										"name": "flag:infs13",
										"operator": "+=",
										"value": "1"
									},
									{
										"type": "setValue",
										"name": "flag:xxex",
										"operator": "+=",
										"value": "30"
									},
									{
										"type": "setValue",
										"name": "flag:ip",
										"operator": "-=",
										"value": "15"
									}
								]
							},
							{
								"text": "20  正物质转化倍率变为1:100",
								"icon": "I913",
								"color": [
									241,
									222,
									121,
									1
								],
								"need": "flag:ip>=20",
								"condition": "flag:infs15==0",
								"action": [
									{
										"type": "setValue",
										"name": "flag:infs15",
										"value": "1"
									},
									{
										"type": "setValue",
										"name": "flag:zwzzh",
										"value": "100"
									},
									{
										"type": "setValue",
										"name": "flag:ip",
										"operator": "-=",
										"value": "20"
									}
								]
							},
							{
								"text": "30  获得5无限次数",
								"icon": "I913",
								"color": [
									241,
									222,
									121,
									1
								],
								"need": "flag:ip>=30",
								"condition": "flag:infs12==0",
								"action": [
									{
										"type": "setValue",
										"name": "flag:infs12",
										"value": "1"
									},
									{
										"type": "setValue",
										"name": "flag:inft",
										"operator": "+=",
										"value": "5"
									},
									{
										"type": "setValue",
										"name": "flag:ip",
										"operator": "-=",
										"value": "30"
									}
								]
							},
							{
								"text": "40  推迟“半步无限”状态至8.5e29反物质触发",
								"icon": "I913",
								"color": [
									241,
									222,
									121,
									1
								],
								"need": "flag:ip>=40",
								"condition": "flag:infs14==0",
								"action": [
									{
										"type": "setValue",
										"name": "flag:halfinf",
										"value": "8.5e29"
									},
									{
										"type": "setValue",
										"name": "flag:infs14",
										"value": "1"
									},
									{
										"type": "setValue",
										"name": "flag:ip",
										"operator": "-=",
										"value": "40"
									}
								]
							},
							{
								"text": "50  解锁\r[red]第一反物质挑战\r",
								"icon": "I913",
								"color": [
									241,
									222,
									121,
									1
								],
								"need": "flag:ip>=50",
								"condition": "flag:infs16==0",
								"action": [
									{
										"type": "setValue",
										"name": "flag:infs16",
										"value": "1"
									},
									{
										"type": "setValue",
										"name": "flag:C1",
										"value": "1"
									},
									{
										"type": "setValue",
										"name": "flag:ip",
										"operator": "-=",
										"value": "50"
									}
								]
							},
							{
								"text": "退出",
								"action": [
									{
										"type": "break",
										"n": 1
									}
								]
							}
						]
					}
				]
			}
		],
		"反物质潮汐6": [
			{
				"type": "comment",
				"text": "二阶里程碑"
			},
			{
				"type": "choices",
				"text": "   当前为第二无限次数里程碑。你进行了\r[orange] ${flag:inft} 次无限\r。",
				"choices": [
					{
						"text": "12  大坍缩时保留亿分之一的正物质",
						"icon": "I913",
						"color": [
							241,
							222,
							121,
							1
						],
						"need": "flag:inft>=12",
						"condition": "flag:wx11==0",
						"action": [
							{
								"type": "comment",
								"text": "新版商店中需要手动扣减金币和增加访问次数"
							},
							{
								"type": "setValue",
								"name": "flag:zwzbl",
								"value": "100000000"
							},
							{
								"type": "setValue",
								"name": "flag:wx11",
								"value": "1"
							},
							{
								"type": "insert",
								"name": "反物质潮汐6"
							}
						]
					},
					{
						"text": "14  反物质、正物质潮汐消耗减为初始1/50",
						"icon": "I913",
						"color": [
							241,
							222,
							121,
							1
						],
						"need": "flag:inft>=14",
						"condition": "flag:wx12==0",
						"action": [
							{
								"type": "comment",
								"text": "新版商店中需要手动扣减金币和增加访问次数"
							},
							{
								"type": "setValue",
								"name": "flag:cost1",
								"operator": "+=",
								"value": "40"
							},
							{
								"type": "setValue",
								"name": "flag:wx12",
								"value": "1"
							},
							{
								"type": "insert",
								"name": "反物质潮汐6"
							}
						]
					},
					{
						"text": "16 坍缩得到（反物质/9.22e18）^0.1无限点数",
						"icon": "I913",
						"color": [
							241,
							222,
							121,
							1
						],
						"need": "flag:inft>=16",
						"condition": "flag:wx13==0",
						"action": [
							{
								"type": "comment",
								"text": "新版商店中需要手动扣减金币和增加访问次数"
							},
							{
								"type": "setValue",
								"name": "flag:inf8",
								"operator": "+=",
								"value": "1"
							},
							{
								"type": "setValue",
								"name": "flag:wx13",
								"value": "1"
							},
							{
								"type": "insert",
								"name": "反物质潮汐6"
							}
						]
					},
					{
						"text": "19  每次重置后，你都拥有4黄、2蓝、1红",
						"icon": "I913",
						"color": [
							241,
							222,
							121,
							1
						],
						"need": "flag:inft>=19",
						"condition": "flag:wx14==0",
						"action": [
							{
								"type": "comment",
								"text": "新版商店中需要手动扣减金币和增加访问次数"
							},
							{
								"type": "setValue",
								"name": "flag:yellow",
								"value": "4"
							},
							{
								"type": "setValue",
								"name": "flag:blue",
								"value": "2"
							},
							{
								"type": "setValue",
								"name": "flag:red",
								"value": "1"
							},
							{
								"type": "setValue",
								"name": "flag:wx14",
								"value": "1"
							},
							{
								"type": "insert",
								"name": "反物质潮汐6"
							}
						]
					},
					{
						"text": "22  护盾效力*当前无限点数%（上限922倍基础）",
						"icon": "I913",
						"color": [
							241,
							222,
							121,
							1
						],
						"need": "flag:inft>=12",
						"condition": "flag:wx15==0",
						"action": [
							{
								"type": "comment",
								"text": "新版商店中需要手动扣减金币和增加访问次数"
							},
							{
								"type": "setValue",
								"name": "item:I923",
								"value": "1"
							},
							{
								"type": "setValue",
								"name": "flag:wx15",
								"value": "1"
							},
							{
								"type": "insert",
								"name": "反物质潮汐6"
							}
						]
					},
					{
						"text": "26  开始于二阶反物质潮汐，无限内保留一阶全加成",
						"icon": "I913",
						"color": [
							241,
							222,
							121,
							1
						],
						"need": "flag:inft>=19",
						"condition": "flag:wx16==0",
						"action": [
							{
								"type": "comment",
								"text": "新版商店中需要手动扣减金币和增加访问次数"
							},
							{
								"type": "setValue",
								"name": "flag:startshop",
								"value": "2"
							},
							{
								"type": "setValue",
								"name": "flag:wx16",
								"value": "1"
							},
							"点亮成功！\n这个升级将从\r[gold]下次无限\r开始生效。",
							{
								"type": "insert",
								"name": "反物质潮汐6"
							}
						]
					},
					{
						"text": "30  \r[lime]无限兽\r",
						"icon": "I913",
						"color": [
							241,
							222,
							121,
							1
						],
						"need": "flag:inft>=12",
						"condition": "flag:wx17==0",
						"action": [
							{
								"type": "comment",
								"text": "新版商店中需要手动扣减金币和增加访问次数"
							},
							{
								"type": "animate",
								"name": "magic",
								"loc": "hero"
							},
							"摸了！不做了！",
							{
								"type": "setValue",
								"name": "flag:wx17",
								"value": "1"
							},
							{
								"type": "win",
								"reason": "摸了"
							}
						]
					},
					{
						"text": "离开",
						"color": [
							255,
							255,
							255,
							1
						],
						"action": []
					}
				]
			}
		],
		"反物质潮汐7": [
			{
				"type": "comment",
				"text": "infs：三阶无限商店"
			},
			{
				"type": "while",
				"condition": "true",
				"data": [
					{
						"type": "choices",
						"text": "  你拥有\r[orange] ${flag:ip} 无限点数\r。\n  进行了\r[orange] ${flag:inft} 次无限\r。\n  消耗无限点数获取升级，\n  购买所有项后，自动抵达下一阶商店。",
						"choices": [
							{
								"text": "50  每把蓝钥匙永久提供1.2%防御效力，上限30把",
								"icon": "I913",
								"color": [
									241,
									222,
									121,
									1
								],
								"need": "flag:ip>=50",
								"condition": "flag:infs17==0",
								"action": [
									{
										"type": "setValue",
										"name": "flag:infs17",
										"operator": "+=",
										"value": "1"
									},
									{
										"type": "setValue",
										"name": "item:I827",
										"value": "1"
									},
									{
										"type": "setValue",
										"name": "flag:ip",
										"operator": "-=",
										"value": "50"
									}
								]
							},
							{
								"text": "80  杀怪反物质*(1+维度提升)^1.75→1.85",
								"icon": "I913",
								"color": [
									241,
									222,
									121,
									1
								],
								"need": "flag:ip>=80",
								"condition": "flag:infs19==0",
								"action": [
									{
										"type": "setValue",
										"name": "flag:infs19",
										"value": "1"
									},
									{
										"type": "setValue",
										"name": "item:I733",
										"value": "0"
									},
									{
										"type": "setValue",
										"name": "item:I1010",
										"value": "1"
									},
									{
										"type": "setValue",
										"name": "flag:ip",
										"operator": "-=",
										"value": "80"
									}
								]
							},
							{
								"text": "100  整个无限宇宙怪物属性倍增削弱1/10",
								"icon": "I913",
								"color": [
									241,
									222,
									121,
									1
								],
								"need": "flag:ip>=100",
								"condition": "flag:infs18==0",
								"action": [
									{
										"type": "setValue",
										"name": "flag:infs18",
										"operator": "+=",
										"value": "1"
									},
									{
										"type": "setValue",
										"name": "flag:un2",
										"operator": "*=",
										"value": "0.9"
									},
									{
										"type": "setValue",
										"name": "flag:ip",
										"operator": "-=",
										"value": "100"
									}
								]
							},
							{
								"text": "200  推迟“半步无限”状态至3.4e38反物质触发",
								"icon": "I913",
								"color": [
									241,
									222,
									121,
									1
								],
								"need": "flag:ip>=200",
								"condition": "flag:infs20<=1",
								"action": [
									{
										"type": "setValue",
										"name": "flag:infs20",
										"operator": "+=",
										"value": "1"
									},
									{
										"type": "setValue",
										"name": "flag:halfinf",
										"value": "3.4e38"
									},
									{
										"type": "setValue",
										"name": "flag:ip",
										"operator": "-=",
										"value": "200"
									}
								]
							},
							{
								"text": "300  杀怪反物质*无限次数→（无限次数^2）倍",
								"icon": "I913",
								"color": [
									241,
									222,
									121,
									1
								],
								"need": "flag:ip>=300",
								"condition": "flag:infs22==0",
								"action": [
									{
										"type": "setValue",
										"name": "flag:infs22",
										"value": "1"
									},
									{
										"type": "setValue",
										"name": "flag:inftko",
										"value": "0"
									},
									{
										"type": "setValue",
										"name": "flag:inftk2",
										"value": "1"
									},
									{
										"type": "setValue",
										"name": "flag:ip",
										"operator": "-=",
										"value": "300"
									}
								]
							},
							{
								"text": "500  每次重置后，反物质基数变为922.34京",
								"icon": "I913",
								"color": [
									241,
									222,
									121,
									1
								],
								"need": "flag:ip>=500",
								"condition": "flag:infs21<=1",
								"action": [
									{
										"type": "setValue",
										"name": "status:money",
										"value": "92234e14"
									},
									{
										"type": "setValue",
										"name": "flag:antix",
										"operator": "+=",
										"value": "92234e14"
									},
									{
										"type": "setValue",
										"name": "flag:infs21",
										"operator": "+=",
										"value": "1"
									},
									{
										"type": "setValue",
										"name": "flag:ip",
										"operator": "-=",
										"value": "500"
									}
								]
							},
							{
								"text": "退出",
								"action": [
									{
										"type": "break",
										"n": 1
									}
								]
							}
						]
					}
				]
			}
		],
		"反物质潮汐8": [
			{
				"type": "comment",
				"text": "三阶里程碑"
			},
			{
				"type": "choices",
				"text": "   当前为第三无限次数里程碑。你进行了\r[orange] ${flag:inft} 次无限\r。",
				"choices": [
					{
						"text": "35  大坍缩时保留亿分之一的正物质",
						"icon": "I913",
						"color": [
							241,
							222,
							121,
							1
						],
						"need": "flag:inft>=35",
						"condition": "flag:wx18==0",
						"action": [
							{
								"type": "comment",
								"text": "新版商店中需要手动扣减金币和增加访问次数"
							},
							{
								"type": "setValue",
								"name": "flag:zwzbl",
								"value": "100000000"
							},
							{
								"type": "setValue",
								"name": "flag:wx18",
								"value": "1"
							},
							{
								"type": "insert",
								"name": "反物质潮汐8"
							}
						]
					},
					{
						"text": "40  反物质、正物质潮汐消耗减为初始1/922京",
						"icon": "I913",
						"color": [
							241,
							222,
							121,
							1
						],
						"need": "flag:inft>=40",
						"condition": "flag:wx19==0",
						"action": [
							{
								"type": "comment",
								"text": "新版商店中需要手动扣减金币和增加访问次数"
							},
							{
								"type": "setValue",
								"name": "flag:cost1",
								"operator": "+=",
								"value": "922e16"
							},
							{
								"type": "setValue",
								"name": "flag:wx19",
								"value": "1"
							},
							{
								"type": "insert",
								"name": "反物质潮汐8"
							}
						]
					},
					{
						"text": "45  坍缩得到（反物质/9.22e18）^0.1无限点数",
						"icon": "I913",
						"color": [
							241,
							222,
							121,
							1
						],
						"need": "flag:inft>=45",
						"condition": "flag:wx20==0",
						"action": [
							{
								"type": "comment",
								"text": "新版商店中需要手动扣减金币和增加访问次数"
							},
							{
								"type": "setValue",
								"name": "flag:inf8",
								"operator": "+=",
								"value": "1"
							},
							{
								"type": "setValue",
								"name": "flag:wx20",
								"value": "1"
							},
							{
								"type": "insert",
								"name": "反物质潮汐8"
							}
						]
					},
					{
						"text": "50  三阶反物质潮汐的购买需求降为1/10",
						"icon": "I913",
						"color": [
							241,
							222,
							121,
							1
						],
						"need": "flag:inft>=50",
						"condition": "flag:wx21==0",
						"action": [
							{
								"type": "setValue",
								"name": "flag:need3",
								"operator": "+=",
								"value": "9"
							},
							{
								"type": "setValue",
								"name": "flag:wx21",
								"value": "1"
							},
							{
								"type": "insert",
								"name": "反物质潮汐8"
							}
						]
					},
					{
						"text": "60  “半步无限”状态反物质倍增0.64→0.75",
						"icon": "I913",
						"color": [
							241,
							222,
							121,
							1
						],
						"need": "flag:inft>=60",
						"condition": "flag:wx22==0",
						"action": [
							{
								"type": "setValue",
								"name": "flag:halfib",
								"value": "0.75"
							},
							{
								"type": "setValue",
								"name": "flag:wx22",
								"value": "1"
							},
							{
								"type": "insert",
								"name": "反物质潮汐8"
							}
						]
					},
					{
						"text": "70  开始于三阶反物质潮汐，无限内保留二阶全加成",
						"icon": "I913",
						"color": [
							241,
							222,
							121,
							1
						],
						"need": "flag:inft>=70",
						"condition": "flag:wx23==0",
						"action": [
							{
								"type": "comment",
								"text": "新版商店中需要手动扣减金币和增加访问次数"
							},
							{
								"type": "setValue",
								"name": "flag:startshop",
								"value": "3"
							},
							"点亮成功！\n这个升级将从\r[gold]下次无限\r开始生效。",
							{
								"type": "animate",
								"name": "magic",
								"loc": "hero"
							},
							{
								"type": "setValue",
								"name": "flag:wx23",
								"value": "1"
							},
							{
								"type": "insert",
								"name": "反物质潮汐8"
							}
						]
					},
					{
						"text": "80  整个无限宇宙怪属性倍增削弱1/10（叠乘无限内）",
						"icon": "I913",
						"color": [
							241,
							222,
							121,
							1
						],
						"need": "flag:inft>=80",
						"condition": "flag:wx24==0",
						"action": [
							{
								"type": "setValue",
								"name": "flag:un2",
								"operator": "*=",
								"value": "0.9"
							},
							{
								"type": "setValue",
								"name": "flag:wx24",
								"value": "1"
							}
						]
					},
					{
						"text": "100  大坍缩时储存反物质的效率变为1万倍",
						"icon": "I913",
						"color": [
							241,
							222,
							121,
							1
						],
						"need": "flag:inft>=100",
						"condition": "flag:wx25==0",
						"action": [
							{
								"type": "comment",
								"text": "新版商店中需要手动扣减金币和增加访问次数"
							},
							{
								"type": "animate",
								"name": "magic",
								"loc": "hero"
							},
							"摸了！不做了！",
							{
								"type": "setValue",
								"name": "flag:wx25",
								"value": "1"
							},
							{
								"type": "win",
								"reason": "摸了"
							}
						]
					},
					{
						"text": "离开",
						"color": [
							255,
							255,
							255,
							1
						],
						"action": []
					}
				]
			}
		],
		"反物质潮汐9": [
			{
				"type": "comment",
				"text": "三阶反物质潮汐"
			},
			{
				"type": "while",
				"condition": "true",
				"data": [
					{
						"type": "choices",
						"choices": [
							{
								"text": "2  ${parseFloat(1e32*flag:sh1).toExponential(2)}",
								"icon": "I576",
								"need": "status:money>=1e32*flag:sh1/flag:need3",
								"condition": "1e32*flag:sh1<=1e66",
								"action": [
									{
										"type": "setValue",
										"name": "item:I576",
										"operator": "+=",
										"value": "2"
									},
									{
										"type": "setValue",
										"name": "status:money",
										"operator": "-=",
										"value": "1e32*flag:sh1/flag:cost1"
									},
									{
										"type": "setValue",
										"name": "flag:sh1",
										"operator": "*=",
										"value": "2"
									}
								]
							},
							{
								"text": "10  ${parseFloat(1e34*flag:sh2).toExponential(2)}",
								"icon": "I576",
								"need": "status:money>=1e34*flag:sh2/flag:need3",
								"condition": "1e34*flag:sh2<=1e66",
								"action": [
									{
										"type": "setValue",
										"name": "item:I576",
										"operator": "+=",
										"value": "10"
									},
									{
										"type": "setValue",
										"name": "status:money",
										"operator": "-=",
										"value": "1e34*flag:sh2/flag:cost1"
									},
									{
										"type": "setValue",
										"name": "flag:sh2",
										"operator": "*=",
										"value": "10"
									}
								]
							},
							{
								"text": "2  ${parseFloat(1e32*flag:sh3).toExponential(2)}",
								"icon": "I577",
								"need": "status:money>=1e32*flag:sh3/flag:need3",
								"condition": "1e32*flag:sh3<=1e66",
								"action": [
									{
										"type": "setValue",
										"name": "item:I577",
										"operator": "+=",
										"value": "2"
									},
									{
										"type": "setValue",
										"name": "status:money",
										"operator": "-=",
										"value": "1e32*flag:sh3/flag:cost1"
									},
									{
										"type": "setValue",
										"name": "flag:sh3",
										"operator": "*=",
										"value": "2"
									}
								]
							},
							{
								"text": "10  ${parseFloat(1e34*flag:sh4).toExponential(2)}",
								"icon": "I577",
								"need": "status:money>=1e34*flag:sh4/flag:need3",
								"condition": "1e34*flag:sh4<=1e66",
								"action": [
									{
										"type": "setValue",
										"name": "item:I577",
										"operator": "+=",
										"value": "10"
									},
									{
										"type": "setValue",
										"name": "status:money",
										"operator": "-=",
										"value": "1e34*flag:sh4/flag:cost1"
									},
									{
										"type": "setValue",
										"name": "flag:sh4",
										"operator": "*=",
										"value": "10"
									}
								]
							},
							{
								"text": "4  ${parseFloat(1e32*flag:sh5).toExponential(2)}",
								"icon": "weakWine",
								"need": "status:money>=1e32*flag:sh5/flag:need3",
								"condition": "1e32*flag:sh5<=1e66",
								"action": [
									{
										"type": "setValue",
										"name": "item:weakWine",
										"operator": "+=",
										"value": "4"
									},
									{
										"type": "setValue",
										"name": "status:money",
										"operator": "-=",
										"value": "1e32*flag:sh5/flag:cost1"
									},
									{
										"type": "setValue",
										"name": "flag:sh5",
										"operator": "*=",
										"value": "2"
									}
								]
							},
							{
								"text": "20  ${parseFloat(1e34*flag:sh6).toExponential(2)}",
								"icon": "weakWine",
								"need": "status:money>=1e34*flag:sh6/flag:need3",
								"condition": "1e34*flag:sh6<=1e66",
								"action": [
									{
										"type": "setValue",
										"name": "item:weakWine",
										"operator": "+=",
										"value": "20"
									},
									{
										"type": "setValue",
										"name": "status:money",
										"operator": "-=",
										"value": "1e34*flag:sh6/flag:cost1"
									},
									{
										"type": "setValue",
										"name": "flag:sh6",
										"operator": "*=",
										"value": "10"
									}
								]
							},
							{
								"text": "生命翻五倍  ${parseFloat(1e35*flag:sh7).toExponential(2)}",
								"icon": "I977",
								"need": "status:money>=1e35*flag:sh7/flag:need3",
								"condition": "1e35*flag:sh7<=1e66",
								"action": [
									{
										"type": "setValue",
										"name": "status:hp",
										"operator": "*=",
										"value": "5"
									},
									{
										"type": "setValue",
										"name": "status:money",
										"operator": "-=",
										"value": "1e35*flag:sh7/flag:cost1"
									},
									{
										"type": "setValue",
										"name": "flag:sh7",
										"operator": "*=",
										"value": "50"
									}
								]
							},
							{
								"text": "三围属性增加一半  ${parseFloat(2.5e35*flag:sh8).toExponential(2)}",
								"icon": "I1040",
								"need": "status:money>=2.5e35*flag:sh8/flag:need3",
								"condition": "2.5e35*flag:sh8<=1e66",
								"action": [
									{
										"type": "setValue",
										"name": "status:atk",
										"operator": "*=",
										"value": "1.5"
									},
									{
										"type": "setValue",
										"name": "status:def",
										"operator": "*=",
										"value": "1.5"
									},
									{
										"type": "setValue",
										"name": "status:mdef",
										"operator": "*=",
										"value": "1.5"
									},
									{
										"type": "setValue",
										"name": "status:money",
										"operator": "-=",
										"value": "2.5e35*flag:sh8/flag:cost1"
									},
									{
										"type": "setValue",
										"name": "flag:sh8",
										"operator": "*=",
										"value": "400"
									}
								]
							},
							{
								"text": "本局反物质倍增+10%再*1.05  ${parseFloat(1e33*flag:sh9).toExponential(2)}",
								"icon": "I835",
								"need": "status:money>=1e33*flag:sh9/flag:need3",
								"condition": "1e33*flag:sh9<=1e66",
								"action": [
									{
										"type": "setValue",
										"name": "flag:fwz",
										"operator": "+=",
										"value": "0.1"
									},
									{
										"type": "setValue",
										"name": "flag:fwz",
										"operator": "*=",
										"value": "1.05"
									},
									{
										"type": "setValue",
										"name": "status:money",
										"operator": "-=",
										"value": "1e33*flag:sh9/flag:cost1"
									},
									{
										"type": "setValue",
										"name": "flag:sh9",
										"operator": "*=",
										"value": "1000"
									}
								]
							},
							{
								"text": "立即进行一次不重置地图的维度提升  ${parseFloat(9.22e33*flag:sh10).toExponential(2)}",
								"icon": "I729",
								"need": "status:money>=9.22e33*flag:sh10/flag:need3",
								"condition": "9.22e33*flag:sh10<=1e66",
								"action": [
									{
										"type": "animate",
										"name": "magic",
										"loc": "hero",
										"async": true
									},
									{
										"type": "waitAsync"
									},
									{
										"type": "if",
										"condition": "(status:money>=flag:halfinf)",
										"true": [
											{
												"type": "setValue",
												"name": "status:money",
												"operator": "*=",
												"value": "(2+flag:fwz+flag:fwz2)*flag:halfib"
											}
										],
										"false": [
											{
												"type": "setValue",
												"name": "status:money",
												"operator": "*=",
												"value": "2+flag:fwz+flag:fwz2"
											}
										]
									},
									{
										"type": "setValue",
										"name": "item:I729",
										"operator": "+=",
										"value": "1"
									},
									{
										"type": "setValue",
										"name": "status:money",
										"operator": "-=",
										"value": "9.22e33*flag:sh10/flag:cost1"
									},
									{
										"type": "setValue",
										"name": "flag:sh10",
										"operator": "*=",
										"value": "10000"
									}
								]
							},
							{
								"text": "除该项外所有项的需求与消耗降为10%  ${parseFloat(1e36*flag:sh11).toExponential(2)}",
								"icon": "I1008",
								"need": "status:money>=1e36*flag:sh11/flag:need3",
								"condition": "1e36*flag:sh11<=1e66",
								"action": [
									{
										"type": "setValue",
										"name": "flag:sh1",
										"operator": "*=",
										"value": "0.1"
									},
									{
										"type": "setValue",
										"name": "flag:sh2",
										"operator": "*=",
										"value": "0.1"
									},
									{
										"type": "setValue",
										"name": "flag:sh3",
										"operator": "*=",
										"value": "0.1"
									},
									{
										"type": "setValue",
										"name": "flag:sh4",
										"operator": "*=",
										"value": "0.1"
									},
									{
										"type": "setValue",
										"name": "flag:sh5",
										"operator": "*=",
										"value": "0.1"
									},
									{
										"type": "setValue",
										"name": "flag:sh6",
										"operator": "*=",
										"value": "0.1"
									},
									{
										"type": "setValue",
										"name": "flag:sh7",
										"operator": "*=",
										"value": "0.1"
									},
									{
										"type": "setValue",
										"name": "flag:sh8",
										"operator": "*=",
										"value": "0.1"
									},
									{
										"type": "setValue",
										"name": "flag:sh9",
										"operator": "*=",
										"value": "0.1"
									},
									{
										"type": "setValue",
										"name": "flag:sh10",
										"operator": "*=",
										"value": "0.1"
									},
									{
										"type": "setValue",
										"name": "flag:sh11",
										"operator": "*=",
										"value": "5000"
									}
								]
							},
							{
								"text": "永久升级商店  1e+66",
								"icon": "I598",
								"need": "status:money>=1e66/flag:cost1/flag:need3",
								"action": [
									{
										"type": "setValue",
										"name": "flag:fwz",
										"operator": "+=",
										"value": "0.1"
									},
									{
										"type": "setValue",
										"name": "flag:fwz",
										"operator": "*=",
										"value": "1.05"
									},
									{
										"type": "setValue",
										"name": "status:money",
										"operator": "-=",
										"value": "1e66/flag:cost1"
									},
									{
										"type": "setValue",
										"name": "flag:sh10",
										"operator": "*=",
										"value": "10000"
									}
								]
							},
							{
								"text": "离开",
								"action": [
									{
										"type": "break",
										"n": 1
									}
								]
							}
						]
					}
				]
			}
		],
		"割草事件": [
			{
				"type": "insert",
				"name": "总增益"
			},
			{
				"type": "insert",
				"name": "自动化"
			},
			{
				"type": "if",
				"condition": "(flag:gcjgdj===10)",
				"_collapsed": true,
				"true": [
					{
						"type": "sleep",
						"time": 50,
						"noSkip": true
					},
					{
						"type": "setBlock",
						"number": "greenSlime",
						"loc": [
							[
								6,
								5
							]
						]
					}
				],
				"false": [
					{
						"type": "if",
						"condition": "(flag:gcjgdj===9)",
						"true": [
							{
								"type": "sleep",
								"time": 75,
								"noSkip": true
							},
							{
								"type": "setBlock",
								"number": "greenSlime",
								"loc": [
									[
										6,
										5
									]
								]
							}
						],
						"false": [
							{
								"type": "if",
								"condition": "(flag:gcjgdj===8)",
								"true": [
									{
										"type": "sleep",
										"time": 100,
										"noSkip": true
									},
									{
										"type": "setBlock",
										"number": "greenSlime",
										"loc": [
											[
												6,
												5
											]
										]
									}
								],
								"false": [
									{
										"type": "if",
										"condition": "(flag:gcjgdj===7)",
										"true": [
											{
												"type": "sleep",
												"time": 125,
												"noSkip": true
											},
											{
												"type": "setBlock",
												"number": "greenSlime",
												"loc": [
													[
														6,
														5
													]
												]
											}
										],
										"false": [
											{
												"type": "if",
												"condition": "(flag:gcjgdj===6)",
												"true": [
													{
														"type": "sleep",
														"time": 150,
														"noSkip": true
													},
													{
														"type": "setBlock",
														"number": "greenSlime",
														"loc": [
															[
																6,
																5
															]
														]
													}
												],
												"false": [
													{
														"type": "if",
														"condition": "(flag:gcjgdj===5)",
														"true": [
															{
																"type": "sleep",
																"time": 175,
																"noSkip": true
															},
															{
																"type": "setBlock",
																"number": "greenSlime",
																"loc": [
																	[
																		6,
																		5
																	]
																]
															}
														],
														"false": [
															{
																"type": "if",
																"condition": "(flag:gcjgdj===4)",
																"true": [
																	{
																		"type": "sleep",
																		"time": 200,
																		"noSkip": true
																	},
																	{
																		"type": "setBlock",
																		"number": "greenSlime",
																		"loc": [
																			[
																				6,
																				5
																			]
																		]
																	}
																],
																"false": [
																	{
																		"type": "if",
																		"condition": "(flag:gcjgdj===3)",
																		"true": [
																			{
																				"type": "sleep",
																				"time": 400,
																				"noSkip": true
																			},
																			{
																				"type": "setBlock",
																				"number": "greenSlime",
																				"loc": [
																					[
																						6,
																						5
																					]
																				]
																			}
																		],
																		"false": [
																			{
																				"type": "if",
																				"condition": "(flag:gcjgdj===2)",
																				"true": [
																					{
																						"type": "sleep",
																						"time": 600,
																						"noSkip": true
																					},
																					{
																						"type": "setBlock",
																						"number": "greenSlime",
																						"loc": [
																							[
																								6,
																								5
																							]
																						]
																					}
																				],
																				"false": [
																					{
																						"type": "if",
																						"condition": "(flag:gcjgdj===1)",
																						"true": [
																							{
																								"type": "sleep",
																								"time": 800,
																								"noSkip": true
																							},
																							{
																								"type": "setBlock",
																								"number": "greenSlime",
																								"loc": [
																									[
																										6,
																										5
																									]
																								]
																							}
																						],
																						"false": [
																							{
																								"type": "sleep",
																								"time": 1000,
																								"noSkip": true
																							},
																							{
																								"type": "setBlock",
																								"number": "greenSlime",
																								"loc": [
																									[
																										6,
																										5
																									]
																								]
																							}
																						]
																					}
																				]
																			}
																		]
																	}
																]
															}
														]
													}
												]
											}
										]
									}
								]
							}
						]
					}
				]
			},
			{
				"type": "while",
				"condition": "(status:exp<=0)",
				"data": [
					{
						"type": "setValue",
						"name": "status:hp",
						"operator": "+=",
						"value": "1"
					},
					{
						"type": "setValue",
						"name": "status:exp",
						"value": "(Math.pow(10,(Math.pow(status:hp,flag:lvzs))))"
					}
				]
			},
			{
				"type": "if",
				"condition": "(flag:jd>=1)",
				"true": [
					{
						"type": "setValue",
						"name": "flag:bj",
						"value": "core.rand(100)"
					},
					{
						"type": "if",
						"condition": "(flag:bj<=1)",
						"true": [
							{
								"type": "setValue",
								"name": "status:mana",
								"operator": "+=",
								"value": "(Math.max(flag:zbjzy,1))"
							}
						]
					}
				]
			}
		],
		"总增益": [
			{
				"type": "setValue",
				"name": "flag:zczy",
				"value": "((((flag:gczy*(Math.max(flag:pczy,1)))*Math.pow(flag:gcfw,2)))*(Math.max(flag:bczy,1)))"
			},
			{
				"type": "setValue",
				"name": "flag:zjyzy",
				"value": "((flag:gjyzy*(Math.max(flag:pjyzy,1)))*(Math.max(flag:bjyzy,1)))"
			},
			{
				"type": "setValue",
				"name": "flag:zbjzy",
				"value": "(Math.max(flag:pbjzy,1))"
			}
		],
		"重置后": [
			{
				"type": "if",
				"condition": "(flag:blgcjg===0)",
				"true": [
					{
						"type": "setValue",
						"name": "flag:gcjg",
						"value": "1000"
					},
					{
						"type": "setValue",
						"name": "flag:gcjgdj",
						"value": "0"
					}
				]
			},
			{
				"type": "setValue",
				"name": "flag:gu1c",
				"value": "1"
			},
			{
				"type": "setValue",
				"name": "flag:gu2c",
				"value": "5"
			},
			{
				"type": "setValue",
				"name": "flag:gu3c",
				"value": "5"
			},
			{
				"type": "setValue",
				"name": "flag:gu4c",
				"value": "100"
			},
			{
				"type": "setValue",
				"name": "flag:gczy",
				"value": "1"
			},
			{
				"type": "setValue",
				"name": "flag:gjyzy",
				"value": "1"
			},
			{
				"type": "setValue",
				"name": "flag:gcfw",
				"value": "1"
			},
			{
				"type": "setValue",
				"name": "status:hp",
				"value": "1"
			},
			{
				"type": "setValue",
				"name": "status:exp",
				"value": "10"
			},
			{
				"type": "setValue",
				"name": "status:money",
				"value": "0"
			}
		],
		"自动化": [
			{
				"type": "if",
				"condition": "(flag:zdgu2===1)",
				"true": [
					{
						"type": "setValue",
						"name": "flag:gczy",
						"value": "(Math.floor(Math.log10(status:money)/Math.log10(1.2)))"
					},
					{
						"type": "setValue",
						"name": "flag:gu2c",
						"value": "(Math.pow(1.2,(flag:gczy+1)))"
					}
				]
			},
			{
				"type": "if",
				"condition": "(flag:zdgu3===1)",
				"true": [
					{
						"type": "setValue",
						"name": "flag:gjyzy",
						"value": "(Math.floor(Math.log10(status:money)/Math.log10(1.2)))"
					},
					{
						"type": "setValue",
						"name": "flag:gu3c",
						"value": "(Math.pow(1.2,(flag:gjyzy+1)))"
					}
				]
			},
			{
				"type": "if",
				"condition": "(flag:zdgu4===1)",
				"true": [
					{
						"type": "setValue",
						"name": "flag:gcfw",
						"value": "(Math.floor(Math.log10(status:money/100)/Math.log10(2.5)))"
					},
					{
						"type": "setValue",
						"name": "flag:gu4c",
						"value": "((Math.pow(2.5,(flag:gcfw+1)))*100)"
					}
				]
			}
		]
	}
}