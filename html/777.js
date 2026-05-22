
with aa as (select '202605' as tar_month)
select
oo.cust_cd as cust_cd,
    max(oo.cust_name) as cust_name,
    sum(oo.order_kin_total - case when oo.haso_mi_henkin_kbn = '00' then 0 else oo.haso_mi_kin end) as mouth_kin,
    max(left(cu.ins_datetime, 10)) as ins_datetime,
    max(coalesce(inv2.last_uri_yyyymm, '')) as last_uri_yyyymm
from aa
inner join orosi.t_lian_order oo on 1=1
inner join orosi.m_lian_brands mb on mb.brand_cd = oo.brand_cd
inner join orosi.m_lian_brand_kbn mk on mk.brand_cd = mb.brand_cd
--対象月の月末時点のブランド区分を基準にする
and replace(mk.start_day, '-', '') <= to_char(to_date(aa.tar_month, 'YYYYMM') + interval '1 month - 1 day', 'YYYYMMDD')
and replace(mk.end_day,   '-', '') >= to_char(to_date(aa.tar_month, 'YYYYMM') + interval '1 month - 1 day', 'YYYYMMDD')
inner join orosi.m_lian_custs cu on cu.cust_cd = oo.cust_cd
left join (
    select oo.cust_cd, max(oo.cust_name) as cust_name, max(oo.uri_yyyymm) as last_uri_yyyymm
from aa inner join orosi.t_lian_order oo on 1=1
where 1=1
and oo.uri_yyyymm >= to_char(to_date(aa.tar_month, 'YYYYMM') - interval '13 month', 'YYYYMM') --対象月の前年前月
and oo.uri_yyyymm <  to_char(to_date(aa.tar_month, 'YYYYMM') - interval '1 month',  'YYYYMM') --対象月の前月
group by oo.cust_cd
) inv on inv.cust_cd = oo.cust_cd
left join (
    select oo.cust_cd, max(oo.cust_name) as cust_name, max(oo.uri_yyyymm) as last_uri_yyyymm
from aa inner join orosi.t_lian_order oo on 1=1
where 1=1
and oo.uri_yyyymm < to_char(to_date(aa.tar_month, 'YYYYMM') - interval '13 month', 'YYYYMM') --対象月の前年前月
group by oo.cust_cd
) inv2 on inv2.cust_cd = oo.cust_cd
where 1=1
and oo.uri_yyyymm = to_char(to_date(aa.tar_month, 'YYYYMM') - interval '1 month',  'YYYYMM') --対象月の前月
and mk.brand_kbn != 'B3-COS'
and inv.cust_cd is null
group by oo.cust_cd
having sum(oo.order_kin_total - case when oo.haso_mi_henkin_kbn = '00' then 0 else oo.haso_mi_kin end) > 30000
order by max(left(cu.ins_datetime, 10))

